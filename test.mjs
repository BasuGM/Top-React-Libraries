import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import catalog from "./data/catalog.json" with { type: "json" };
import guides from "./data/guides.json" with { type: "json" };
import questions from "./data/questions.json" with { type: "json" };
import sources from "./data/sources.json" with { type: "json" };
const { libraries, categories } = catalog;
test("all packages have complete guides and references", () => {
  for (const { slug } of libraries) {
    for (const field of ["summary", "limit", "topic", "code"])
      assert.ok(guides[slug][field]?.trim(), slug);
    assert.equal(new URL(sources[slug].url).protocol, "https:");
    assert.equal(questions[slug].length, 3);
  }
});
test("rank order independent of tiers", () => {
  assert.deepEqual(
    [1, 2, 3].map((t) => libraries.filter((l) => l.tier === t).length),
    [14, 55, 31],
  );
  assert.equal(
    libraries
      .filter((l) => l.category === "forms-validation")
      .find((l) => l.slug === "zod").rank,
    12,
  );
});
test("export includes all 118 pages and internal links resolve", () => {
  const paths = [
    "",
    "top-100",
    "interview",
    "progress",
    "methodology",
    "practice",
    "categories",
    "compare",
    ...Object.keys(categories).map((k) => "categories/" + k),
    ...libraries.map((l) => "library/" + l.slug),
  ];
  assert.equal(paths.length, 118);
  for (const path of paths) {
    const html = fs.readFileSync("out/" + path + "/index.html", "utf8");
    assert.match(html, /<h1/);
    for (const [, link] of html.matchAll(/href="(\/[^"]*)"/g)) {
      let local = decodeURIComponent(link.split(/[?#]/)[0]).replace(
        process.env.BASE_PATH || "",
        "",
      );
      assert.ok(fs.existsSync("out" + local), link);
    }
  }
});
test("both directories include each catalog slug", () => {
  for (const path of ["top-100", "categories"]) {
    let html = fs.readFileSync("out/" + path + "/index.html", "utf8");
    for (const { slug } of libraries)
      assert.ok(html.includes("/library/" + slug + "/"), slug);
  }
});
