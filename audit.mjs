import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
const server = http
  .createServer((req, res) => {
    let path = new URL(req.url, "http://localhost").pathname.replace(
      process.env.BASE_PATH || "",
      "",
    );
    if (decodeURIComponent(path).split("/").includes("..")) {
      res.statusCode = 400;
      res.end();
      return;
    }
    if (path.endsWith("/")) path += "index.html";
    res.setHeader(
      "Content-Type",
      {
        js: "text/javascript",
        svg: "image/svg+xml",
        css: "text/css",
        html: "text/html",
        woff2: "font/woff2",
      }[path.split(".").pop()] || "text/plain",
    );
    fs.readFile("out" + decodeURIComponent(path), (e, b) => {
      if (e) res.statusCode = 404;
      res.end(b);
    });
  })
  .listen(8872, "127.0.0.1");
const b = await chromium.launch({ channel: "chrome" }),
  p = await b.newPage(),
  root = "http://127.0.0.1:8872" + (process.env.BASE_PATH || "") + "/";
p.on("console", (m) => console.log(m.text().slice(0, 100)));
p.on("pageerror", (e) => console.log(e.message));
try {
  for (const path of [
    "",
    "top-100/",
    "categories/",
    "library/zod/",
    "categories/state-management/",
    "interview/",
    "progress/",
    "practice/",
    "compare/?ids=zustand,redux-toolkit",
    "methodology/",
  ]) {
    await p.goto(root + path);
    await p.waitForTimeout(500);
    const metrics = await p.evaluate(() => ({
      fcp: performance.getEntriesByName("first-contentful-paint")[0]?.startTime,
      js: performance
        .getEntriesByType("resource")
        .filter((r) => r.name.endsWith(".js"))
        .reduce((t, r) => t + r.decodedBodySize, 0),
      nodes: document.querySelectorAll("*").length,
    }));
    await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    console.log(
      path || "home",
      metrics,
      await p.evaluate(async () =>
        (
          await window.axe.run({
            runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
          })
        ).violations.map((v) => [
          v.id,
          v.nodes.length,
          v.nodes[0].target.join(" "),
        ]),
      ),
    );
  }
} finally {
  await b.close();
  server.close();
}
