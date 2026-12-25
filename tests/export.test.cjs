const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");
const { renderToStaticMarkup } = require("react-dom/server");
const profile = require("../public/profile.json");

test("static export contains portfolio content and local images without hydration", () => {
  const html = fs.readFileSync("out/index.html", "utf8");
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main, "Missing exported main content");

  for (const id of ["projects", "experience", "skills", "education", "awards"]) {
    assert.ok(main.includes(`id="${id}"`), `Missing section: ${id}`);
  }
  for (const { name } of profile.projects) {
    assert.ok(main.includes(`<h3>${renderToStaticMarkup(name)}</h3>`), `Missing project: ${name}`);
  }
  for (const [, src] of main.matchAll(/<img\b[^>]*\bsrc="(\/[^"]+)"/g)) {
    assert.ok(fs.existsSync(`out${src}`), `Missing exported image: ${src}`);
  }
});
