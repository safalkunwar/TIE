// Run against a local production preview. This checks server-rendered HTML,
// not client-side interactions. Third-party links are never requested.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const local = new URL(process.argv[2] || "http://127.0.0.1:3027");
assert(local.protocol === "http:" && ["127.0.0.1", "localhost", "[::1]"].includes(local.hostname)
  && !local.username && !local.password, "Pass a loopback HTTP preview URL");
const publicSite = "https://tienepal.com";
const problems = new Set();
const routes = new Set();
const pages = new Map();
const titles = new Map();
const links = new Map();
const assets = new Map();
const flight = "/gallery/video1.mp4";
const check = (ok, error) => { if (!ok) problems.add(error); };

async function get(path) {
  const url = new URL(path, local);
  assert(url.origin === local.origin && !url.username && !url.password, "Only local requests are allowed");
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(30000) });
  assert.equal(response.status, 200, path + " returned " + response.status);
  return response;
}

// Only parse the tags and escaped attributes used by the site's React SSR output.
const entities = { amp: "&", quot: '"', apos: "'", "#x27": "'", "#39": "'", lt: "<", gt: ">" };
const decode = value => value.replace(/&(amp|quot|apos|#x27|#39|lt|gt);/g, (_, key) => entities[key]);
const attrs = tag => Object.fromEntries([...tag.matchAll(/\s([\w:-]+)="([^"]*)"/g)]
  .map(([, key, value]) => [key.toLowerCase(), decode(value)]));
const strip = html => html.replace(/(<script\b[^>]*>)[\s\S]*?<\/script>|<!--[\s\S]*?-->/gi, "$1");
function internal(raw, base) {
  if (!raw || raw.startsWith("data:")) return;
  const url = new URL(raw, new URL(base, local));
  if (url.origin !== local.origin && url.origin !== publicSite) return;
  return url;
}

function asset(raw, base) {
  const url = internal(raw, base);
  if (!url) return;
  // Check the actual local originals once, independent of responsive sizes.
  // Never hit the optimizer with a remote source.
  const src = url.pathname === "/_next/image" ? internal(url.searchParams.get("url"), base) : url;
  if (!src || src.pathname === "/_next/image") return;
  assets.set(src.pathname, base);
}
function cssAssets(css, base) {
  for (const [, raw] of css.matchAll(/url\(\s*["']?([^"')\s]+)["']?\s*\)/gi)) {
    if (!raw.startsWith("#")) asset(raw, base);
  }
}

const sitemap = await (await get("/sitemap.xml")).text();
for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/gi)) {
  const url = new URL(decode(loc));
  assert(url.origin === publicSite && !url.search && !url.hash, "Unexpected sitemap address " + loc);
  assert(/^\/(?:services|test-prep|book|country\/[\w-]+)?$/.test(url.pathname), "Unexpected public route " + loc);
  check(!routes.has(url.pathname), "Duplicate sitemap entry " + loc);
  routes.add(url.pathname);
}
for (const path of ["/", "/book", "/services", "/test-prep"]) check(routes.has(path), "Missing sitemap route " + path);
check([...routes].some(p => p.startsWith("/country/")), "Sitemap has no country guides");
const robots = await (await get("/robots.txt")).text();
check(robots.includes("Sitemap: " + publicSite + "/sitemap.xml"), "Missing robots sitemap reference");
const admin = strip(await (await get("/admin")).text());
check([...admin.matchAll(/<meta\b[^>]*>/gi)].map(([tag]) => attrs(tag))
  .some(meta => meta.name === "robots" && /\bnoindex\b/i.test(meta.content)), "/admin needs noindex");

async function page(path) {
  const response = await get(path);
  assert.match(response.headers.get("content-type") || "", /text\/html/i);
  const html = strip(await response.text());
  const ids = new Set();
  const canonical = [];
  const meta = new Map();
  for (const [tag, name] of html.matchAll(/<([a-z][\w:-]*)\b[^>]*>/gi)) {
    const a = attrs(tag);
    if (a.id) {
      check(!ids.has(a.id), path + " has duplicate id " + a.id);
      ids.add(a.id);
    }
    if (name === "a") {
      check(a.href && a.href !== "#", path + " has an empty link");
      const destination = internal(a.href, path);
      if (destination) {
        const target = destination.pathname + destination.search + destination.hash;
        if (/\.[\w]+$/.test(destination.pathname)) asset(a.href, path);
        else links.set(target, path);
      }
    }
    if (name === "link") {
      if (a.rel === "canonical") canonical.push(a.href);
      if (["stylesheet", "icon", "preload", "modulepreload"].includes(a.rel)) asset(a.href, path);
    }
    if (name === "meta") {
      meta.set(a.property || a.name, a.content);
      if ([a.property, a.name].some(key => ["og:image", "twitter:image"].includes(key))) asset(a.content, path);
    }
    if (name === "img") check("alt" in a, path + " missing alt attribute on " + a.src);
    if (a.src) asset(a.src, path);
    if (a.poster) asset(a.poster, path);
    if (a.style) cssAssets(a.style, path);
    for (const entry of (a.srcset || a.imagesrcset || "").split(",")) {
      if (entry.trim().startsWith("/")) asset(entry.trim().split(/\s+/)[0], path);
    }
  }
  pages.set(path, ids);
  const expected = publicSite + path;
  const pointsHere = value => value === expected || (path === "/" && value === publicSite);
  check(canonical.length === 1 && pointsHere(canonical[0]), path + " canonical expected " + expected);
  check(pointsHere(meta.get("og:url")), path + " has incorrect og:url");
  check(meta.get("description")?.trim(), path + " missing description");
  check(!/\bnoindex\b/i.test(meta.get("robots")), path + " is marked noindex");
  check((html.match(/<h1\b/gi) || []).length === 1, path + " needs one h1");
  const titleTags = [...html.matchAll(/<title(?:\s[^>]*)?>([^<]+)<\/title>/gi)];
  const title = decode(titleTags[0]?.[1] || "").trim();
  check(titleTags.length === 1 && title, path + " needs one document title");
  check((title.match(/TIE Nepal/gi) || []).length <= 1, path + " repeats the site name in its title");
  check(!titles.has(title), path + " shares a title with " + titles.get(title));
  titles.set(title, path);
  if (path === "/") {
    const video = [...html.matchAll(/<video\b[^>]*>/gi)].map(([tag]) => attrs(tag)).find(v => v.src === flight);
    check(video && ["autoplay", "playsinline", "loop", "muted"].every(key => key in video),
      "Original homepage video or its playback settings are missing");
  }
}

for (const path of routes) {
  try { await page(path); } catch (error) { problems.add(path + " " + error.message); }
}
const checkedQueries = new Set();
for (const [target, source] of links) {
  const url = new URL(target, local);
  const path = url.pathname;
  if (!routes.has(path)) {
    problems.add(source + " links to a page absent from the sitemap " + target);
    continue;
  }
  if (url.hash) check(pages.get(path)?.has(decodeURIComponent(url.hash.slice(1))), source + " missing target " + target);
  const query = path + url.search;
  if (!url.search || checkedQueries.has(query)) continue;
  checkedQueries.add(query);
  try {
    const html = strip(await (await get(query)).text());
    if (path === "/book") {
      const selected = [...html.matchAll(/<option\b[^>]*>/gi)].map(([tag]) => attrs(tag))
        .filter(option => "selected" in option).map(option => option.value);
      for (const [key, value] of url.searchParams) {
        if (["country", "topic", "exam"].includes(key)) check(selected.includes(value), query + " did not preselect " + value);
      }
    }
  } catch (error) { problems.add(query + " " + error.message); }
}

// Map iteration also visits any font and background assets discovered in CSS.
for (const [path, source] of assets) {
  try {
    const response = await get(path);
    const bytes = Buffer.from(await response.arrayBuffer());
    check(bytes.length && !/text\/html/i.test(response.headers.get("content-type")), path + " missing asset from " + source);
    if (path.endsWith(".css")) cssAssets(bytes.toString(), path);
    if (path === flight) {
      const original = await readFile(new URL("../public" + flight, import.meta.url));
      check(bytes.equals(original), "Served flight video differs from the local original");
    }
  } catch (error) { problems.add(source + " asset " + path + " " + error.message); }
}
console.log("Checked", pages.size, "public pages,", links.size, "internal targets and", assets.size, "local assets.");
if (problems.size) {
  for (const error of problems) console.error("FAIL", error);
  process.exitCode = 1;
} else console.log("Local public site audit passed.");
