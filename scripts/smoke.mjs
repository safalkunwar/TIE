import assert from "node:assert/strict";

const origin = new URL(process.argv[2] || "http://127.0.0.1:3027");
assert(["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname), "Use a local preview");
const countries = ["australia","canada","uk","usa","ireland","denmark","new-zealand","japan"];
const cases = [
  ["/", 200, "/gallery/video1.mp4"], ["/services",200,"career-counselling"], ["/test-prep",200,"Compare programs"],
  ["/prep/student.webp"], ["/gallery/himalaya.webp"], ["/gallery/video1.mp4"],
  ["/book?exam=ielts",200,"initialTopic"], ["/book?country=australia",200,"initialCountry"], ["/book", 200, "wa.me"],
  ...countries.map(slug => ["/country/" + slug]),
  ...countries.map(slug => ["/destinations/" + slug + ".jpg"]),
  ["/sitemap.xml", 200, "/country/australia"], ["/robots.txt", 200, "Sitemap:"],
  ["/admin"], ["/admin/dashboard", 307], ["/api/upload", 401],
  ["/gallery/video1.webp"], ["/og-image.jpg"]
];
for (const [path, status = 200, match] of cases) {
  const response = await fetch(new URL(path, origin), {
    method: path === "/api/upload" ? "POST" : "GET", redirect: "manual",
    signal: AbortSignal.timeout(20000)
  });
  assert.equal(response.status, status, path + " returned " + response.status);
  if (status === 307) assert.equal(new URL(response.headers.get("location"), origin).pathname, "/admin");
  if (match) {
    const body = await response.text();
    assert.ok(body.includes(match), path + " missing " + match);
    if (path === "/") {
      const video = body.match(/<video\b[^>]*src="\/gallery\/video1\.mp4"[^>]*>/i)?.[0];
      assert.ok(video, "Missing original plane video");
      assert.doesNotMatch(video, /\scontrols(?:\s|=|>)/i);
      assert.doesNotMatch(body, /flight-pause|(?:Play|Pause) plane video/);
      for (const attr of ["autoplay", "muted", "loop", "playsinline"]) {
        assert.ok(video.toLowerCase().includes(attr), "Missing video attribute " + attr);
      }
      assert.doesNotMatch(body, /sunrise-flight\.|cloudbank\.webp|aircraft\.webp/);
    }
  }
  else await response.arrayBuffer();
  console.log(status, path);
}
for (const [from, to] of [
  ["/contact", "/book"],
  ["/about/overview", "/#about"],
  ["/destinations/denmark-2", "/country/denmark"],
  ["/destinations/japan", "/country/japan"],
  ["/test-preparation/ielts", "/test-prep#programs"],
  ["/services/course-application", "/services#university-applications"],
]) {
  const res = await fetch(new URL(from, origin), { redirect: "manual" });
  assert.equal(res.status, 308, from);
  assert.equal(new URL(res.headers.get("location"), origin).href, new URL(to, origin).href, from);
  console.log(res.status, from, "->", to);
}
const missing = await fetch(new URL("/missing-study-page", origin));
assert.equal(missing.status, 404);
assert.match(await missing.text(), /find that page/);
const range = await fetch(new URL("/gallery/video1.mp4", origin), { headers: { Range: "bytes=0-1023" } });
assert.equal(range.status, 206);
assert.equal((await range.arrayBuffer()).byteLength, 1024);
console.log("404 page and video seeking passed");
