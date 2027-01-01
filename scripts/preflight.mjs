import { existsSync, readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import env from "@next/env";

env.loadEnvConfig(process.cwd());
const require = createRequire(import.meta.url);
const pkg = require("../package.json");
const missing = [];
for (const dep of Object.keys({ ...pkg.dependencies, ...pkg.devDependencies })) {
  if (!existsSync("node_modules/" + dep + "/package.json")) missing.push(dep);
}
const assets = ["favicon.svg","og-image.jpg","gallery/tie-logo.png","maps/world.svg","gallery/himalaya.webp",
  "gallery/video1.webp", "gallery/video1.mp4", "gallery/membership.jpg",
  ...["student","ielts","pte","toefl","sat","gre","gmat","japanese-language"].map(name => "prep/"+name+".webp"),
  ...["govt-approval.jpg","icef-accredited.png","ecan-logo.jpg","british-council-logo.png","team.jpg"].map(file => "gallery/"+file),
  ...["au","ca","dk","gb","ie","jp","np","nz","us"].map(code => "flags/"+code+".svg"),
  ...["application","career","departure","dream","graduation","visa"].map(k => "gallery/journey-"+k+".jpg")];
for (const asset of assets) {
  const file = "public/" + asset;
  if (!existsSync(file) || statSync(file).size === 0 || !readFileSync(file).length) missing.push(file);
}
if (!process.env.DATABASE_URL?.startsWith("file:")) missing.push("SQLite DATABASE_URL");
if (missing.length) throw Error("Missing prerequisites: " + missing.join(", "));
const { PrismaClient } = require("@prisma/client");
const db = new PrismaClient();
try {
  const rows = await db.country.findMany({where:{published:true},include:{universities:true,countryScholarships:true,faqs:true,hero:true,testimonials:true}});
  if (!rows.length) throw Error("No published countries");
  const videos = await db.videoTestimonial.findMany({ where: { published: true } });
  const invalid = videos.filter(v => !/\.(mp4|webm|mov)(\?|$)/i.test(v.videoUrl));
  if (invalid.length) console.warn(invalid.length + " video entries need a playable file. Hidden on the public page.");
  for (const row of rows) {
    if (!existsSync("public/destinations/"+row.slug+".jpg") && !row.image) throw Error("Missing destination photo: "+row.slug);
  }
  console.log("Prerequisites available. Published country count:",rows.length);
  if ((process.env.ADMIN_SECRET?.length || 0) < 32) {
    if (process.argv.includes("--release")) throw Error("Set a production ADMIN_SECRET (32+ characters)");
    console.warn("Production admin disabled until ADMIN_SECRET has at least 32 characters.");
  }
} finally { await db.$disconnect(); }
