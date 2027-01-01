import { PrismaClient } from "@prisma/client";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

type FacebookGrant = {
  studentName: string;
  countrySlug: string;
  announcement: string;
  sourceUrl: string;
  avatar?: string | null;
  publicationApproved?: boolean;
};

const prisma = new PrismaClient();
const normalize = (text: string) => text.normalize("NFKC").toLowerCase().trim().replace(/\s+/g, " ");

function canonicalSource(raw: string): string {
  const url = new URL(raw.trim());
  if (url.protocol !== "https:" || !["www.facebook.com", "facebook.com", "m.facebook.com"].includes(url.hostname.toLowerCase()) || url.username || url.password) {
    throw Error("A direct HTTPS Facebook post URL is required.");
  }
  const path = url.pathname.replace(/\/+$/, "");
  if (!/\/(posts|videos|reel|photos)\//i.test(path) &&
      !(["/photo.php", "/photo", "/permalink.php", "/story.php"].includes(path) && (url.searchParams.has("fbid") || url.searchParams.has("story_fbid")))) {
    throw Error("A direct Facebook post, photo, or video URL is required; do not use search or profile URLs.");
  }
  const canonical = new URL("https://www.facebook.com" + path);
  for (const key of ["fbid", "story_fbid", "id"]) {
    if (url.searchParams.has(key)) canonical.searchParams.set(key, url.searchParams.get(key)!);
  }
  return canonical.toString();
}

async function main() {
  const args = process.argv.slice(2);
  const input = args.find(arg => !arg.startsWith("--"));
  if (!input) throw Error("Usage: tsx prisma/import-facebook-visa-grants.ts <private JSON file> [--apply] [--publish-approved]");
  if (args.some(arg => arg.startsWith("--") && !["--apply", "--publish-approved"].includes(arg))) throw Error("Unknown flag.");
  const apply = args.includes("--apply");
  const publishApproved = args.includes("--publish-approved");
  const records: unknown = JSON.parse(readFileSync(input, "utf8").replace(/^\uFEFF/, ""));
  if (!Array.isArray(records) || !records.length) throw Error("Supply at least one source-verified visa announcement.");
  const countries = await prisma.country.findMany({ select: { id: true, slug: true } });
  const bySlug = new Map(countries.map(country => [country.slug, country.id]));
  const existing = await prisma.testimonial.findMany({ select: { id: true, studentName: true, countryId: true, sourceUrl: true, sortOrder: true } });
  const seen = new Set(existing.map(row => normalize(row.studentName) + "|" + row.countryId));
  const rows: Array<{id:string; studentName:string; countryId:string; quote:string; sourceUrl:string; avatar:string|null; sortOrder:number; visaGranted:boolean; published:boolean}> = [];
  let skipped = 0;
  for (const raw of records as FacebookGrant[]) {
    if (!raw || typeof raw.studentName !== "string" || typeof raw.countrySlug !== "string" || typeof raw.announcement !== "string" || typeof raw.sourceUrl !== "string") throw Error("Each record must contain studentName, countrySlug, announcement, sourceUrl.");
    if (publishApproved && raw.publicationApproved !== true) throw Error("Every record must be explicitly publication-approved before using --publish-approved.");
    const studentName = raw.studentName.trim();
    const quote = raw.announcement.trim();
    const countryId = bySlug.get(raw.countrySlug.trim());
    if (!studentName || studentName.length > 120 || !quote || quote.length > 600 || !countryId) throw Error("Invalid name, announcement, or unsupported destination. Review the source before continuing.");
    const sourceUrl = canonicalSource(raw.sourceUrl);
    const avatar = typeof raw.avatar === "string" && /^\/students\/tie-fb-[a-z0-9-]+\.(jpe?g|png|webp)$/i.test(raw.avatar) && existsSync(join(process.cwd(), "public", raw.avatar.slice(1))) ? raw.avatar : null;
    const key = normalize(studentName) + "|" + countryId;
    if (seen.has(key)) { skipped++; continue; }
    seen.add(key);
    const id = "tie-fb-visa-" + createHash("sha256").update(key + "|" + sourceUrl).digest("hex").slice(0, 24);
    const sortOrder = 1 + Math.max(-1, ...existing.filter(row => row.countryId === countryId).map(row => row.sortOrder), ...rows.filter(row => row.countryId === countryId).map(row => row.sortOrder));
    // Verified announcement, not a first-person student testimonial. A portrait is an independently verified local asset when present.
    // Default is hidden; an explicit --publish-approved flag is for a reviewed, consent-approved batch only.
    rows.push({ id, studentName, countryId, quote, sourceUrl, avatar, sortOrder, visaGranted: true, published: publishApproved });
  }
  console.log(`${apply ? "Applying" : "Dry run"}: ${rows.length} new ${publishApproved ? "approved published stories" : "hidden drafts"}; ${skipped} duplicate names/destinations skipped.`);
  if (apply) {
    await prisma.$transaction(rows.map(row => prisma.testimonial.upsert({ where: { id: row.id }, update: {}, create: row })));
    console.log("Saved stories. Existing entries and visibility settings were preserved.");
  }
}
main().catch(error => { console.error(error instanceof Error ? error.message : error); process.exitCode = 1; }).finally(() => prisma.$disconnect());
