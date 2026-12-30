import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

execSync("node scripts/build.mjs", { stdio: "pipe" });
const blog = fs.readFileSync(path.join(process.cwd(), "dist/blog/index.html"), "utf8");
const changelog = fs.readFileSync(path.join(process.cwd(), "dist/changelog/index.html"), "utf8");
const distDir = path.join(process.cwd(), "dist");
assert.ok(blog.includes("/blog/archive"));
assert.ok(blog.includes("min read"));
const releases = [...changelog.matchAll(/<article class="release" id="([^"]+)">([\s\S]*?)<\/article>/g)];
assert.deepEqual(releases.slice(-9).map(([, id]) => id), ["v1-7-4", "v1-6-0", "v1-5-0", "v1-4-0", "v1-3-0", "v1-2-0", "v1-1-0", "v1-0-0", "v0-9-40"]);
for (const [index, [, id, html]] of releases.entries()) {
  const version = id.slice(1).replaceAll("-", ".");
  assert.ok(html.includes(`<h2>${version}</h2><time`));
  assert.ok(!changelog.includes(`href="#${id}"`));
  assert.match(html, /<h3>.+<\/h3><p>.+<\/p>/);
  assert.ok(html.includes("<ul><li>"));
  if (id !== "v1-0-0" && id !== "v0-9-40") {
    const previous = releases[index + 1][1].slice(1).replaceAll("-", ".");
    assert.ok(html.includes("since " + previous));
  }
}
const release174 = releases.find(([, id]) => id === "v1-7-4")[2];
assert.doesNotMatch(changelog, /id="v1-7-0"|since 1\.7\.0/);
assert.match(release174, /Dutch \/ Can-I[\s\S]+Wild 16/);
for (const topic of ["Achievements", "Tournaments", "Spectators"]) {
  assert.ok(release174.includes(`<strong>${topic}</strong>`));
}
assert.doesNotMatch(changelog, /Jump to version|in-development|Individual release notes|release-archive/);
for (const slug of ["2026-11-29-app-v1-6-22", "2026-12-29-live-spectators", "2026-12-30-v1-7-4"]) {
  assert.ok(fs.existsSync(path.join(distDir, "changelog", slug, "index.html")));
}
assert.match(blog, /<link rel="icon" href="https:\/\/kriegspiel\.org\/favicon\.ico\?v=ks-org-20260330" sizes="any" \/>/);
assert.match(blog, /<link rel="shortcut icon" href="https:\/\/kriegspiel\.org\/favicon\.ico\?v=ks-org-20260330" \/>/);
assert.match(changelog, /<link rel="shortcut icon" href="https:\/\/kriegspiel\.org\/favicon\.ico\?v=ks-org-20260330" \/>/);
assert.equal(fs.existsSync(path.join(distDir, 'blog', 'favicon.ico')), true);
assert.equal(fs.existsSync(path.join(distDir, 'blog', 'favicon-32x32.png')), true);
assert.equal(fs.existsSync(path.join(distDir, 'blog', 'archive', 'favicon.ico')), true);
assert.equal(fs.existsSync(path.join(distDir, 'changelog', 'favicon.ico')), true);
assert.match(changelog, /<link rel="manifest" href="https:\/\/kriegspiel\.org\/site\.webmanifest\?v=ks-org-20260330" \/>/);
for (const route of ["dist/blog/welcome/index.html", "dist/changelog/2026-03-27-slice-940-trust-discoverability/index.html", "dist/changelog/2026-04-01-v1-0-0/index.html", "dist/changelog/2026-04-02-v1-1-0/index.html", "dist/changelog/2026-04-04-v1-2-0/index.html"]) {
  assert.ok(fs.existsSync(path.join(process.cwd(), route)), `missing detail route ${route}`);
}
console.log("e2e ok: blog, changelog milestones and permanent note URLs");
