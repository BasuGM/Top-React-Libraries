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
  .listen(8871, "127.0.0.1");
const b = await chromium.launch({ channel: "chrome" }),
  p = await b.newPage(),
  root = "http://127.0.0.1:8871" + (process.env.BASE_PATH || "") + "/";
p.on("console", (m) => console.log(m.text().slice(0, 100)));
p.on("pageerror", (e) => console.log(e.message));
try {
  for (const w of [375, 768, 1024, 1440]) {
    await p.setViewportSize({ width: w, height: 900 });
    await p.goto(root);
    await p.waitForTimeout(400);
    console.log(
      "resource bytes",
      await p.evaluate(() =>
        performance
          .getEntriesByType("resource")
          .reduce((a, b) => a + b.decodedBodySize, 0),
      ),
    );
    await p.evaluate(() => document.fonts.ready);
    const snap = await p.screenshot({ path: "/tmp/home" + w + ".png" });
    const original = fs.readFileSync("qa/home" + w + ".png");
    const difference = await p.evaluate(
      async ([a, b]) => {
        async function pixels(encoded) {
          const img = new Image();
          img.src = "data:image/png;base64," + encoded;
          await img.decode();
          const ctx = document.createElement("canvas").getContext("2d");
          ctx.canvas.width = img.width;
          ctx.canvas.height = img.height;
          ctx.drawImage(img, 0, 0);
          return ctx.getImageData(0, 0, img.width, img.height).data;
        }
        const x = await pixels(a),
          y = await pixels(b);
        let n = 0;
        for (let i = 0; i < x.length; i += 4)
          if (
            Math.abs(x[i] - y[i]) +
              Math.abs(x[i + 1] - y[i + 1]) +
              Math.abs(x[i + 2] - y[i + 2]) >
            30
          )
            n++;
        return (n * 400) / x.length;
      },
      [snap.toString("base64"), original.toString("base64")],
    );
    console.log("Homepage changed pixels", w, difference + "%");
  }
  await p.goto(root + "library/tanstack-query/");
  await p.waitForTimeout(500);
  p.setDefaultTimeout(4000);
  await p.waitForTimeout(1200);
  await p.getByRole("button", { name: /How do staleTime/ }).click();
  await p.getByText("Partially knew").click();
  await p.reload();
  await p.waitForTimeout(400);
  console.log(
    "resource bytes",
    await p.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .reduce((a, b) => a + b.decodedBodySize, 0),
    ),
  );
  console.log(await p.evaluate(() => localStorage.getItem("trl-v1")));
  //extended
  p.setDefaultTimeout(4500);
  const go = async (path) => {
    await p.goto(root + path);
    await p.waitForTimeout(230);
  };
  const click = async (text) =>
    p.getByText(text, { exact: true }).first().click();
  for (const w of [375, 768, 1024, 1440]) {
    await p.setViewportSize({ width: w, height: 900 });
    for (const path of [
      "top-100/",
      "interview/",
      "categories/",
      "library/tanstack-query/",
      "compare/?ids=zustand,redux-toolkit",
      "practice/",
      "progress/",
    ]) {
      await go(path);
      let overflow = await p.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      if (overflow) throw Error("Overflow " + path + " " + w + " " + overflow);
      if (path.startsWith("library"))
        await p.getByRole("button", { name: /How do staleTime/ }).click();
      await p.waitForTimeout(350);
      await p.screenshot({ path: "/tmp/" + path.split("/")[0] + w + ".png" });
    }
  }
  await go("categories/");
  const guides = p.getByRole("navigation", { name: "Category guides" }).getByRole("link");
  if ((await guides.count()) !== 10) throw Error("Incomplete category overview");
  await click("Collapse all");
  await p.getByLabel("Jump to category").selectOption("utilities");
  await p.locator("#utilities .row").first().waitFor();
  await guides.first().click();
  await p.waitForURL("**/categories/state-management/");
  await go("top-100/");
  await p.keyboard.press("Control+k");
  await p.locator("dialog input").fill("Zustand");
  await p.keyboard.press("ArrowDown");
  await p.keyboard.press("Enter");
  await p.waitForURL("**/library/zustand/");
  await click("Run demo");
  await click("Increment · 0");
  await p.getByText("Second subscriber · 1").waitFor();
  await go("practice/");
  await click("Quick 10");
  await click("Reveal answer");
  await click("Confident");
  await p.reload();
  await p.getByText(/2 \/ 10/).waitFor();
  await go("interview/?tier=1");
  await p.getByText("42 questions").waitFor();
  console.log("flows passed");
  const {
    default: { libraries },
  } = await import("./data/catalog.json", { with: { type: "json" } });
  for (const rank of [
    2, 3, 5, 6, 11, 12, 16, 21, 23, 25, 26, 30, 33, 43, 46, 47, 49, 50, 51, 65,
    74, 75, 76, 88, 93,
  ]) {
    await go("library/" + libraries[rank - 1].slug + "/");
    await click("Run demo");
    const demo = p.locator("section.answer");
    await demo
      .locator("input,button,textarea,[role=list], [role=listitem]")
      .first()
      .waitFor({ state: "attached" });
    if (await demo.getByText("Evaluate").count()) {
      await click("Evaluate");
      await demo.locator("pre").filter({ hasText: /./ }).waitFor();
    } else if (rank === 3) await click("Invalidate");
    else if (rank === 11) await click("Increment · 0");
    else if (rank === 33) await click("Move");
    else if (rank === 76) await click("Show notification");
    else if (rank === 75) await demo.locator("textarea").fill("**Hello**");
    else if (rank === 5 || rank === 93)
      await demo.locator("input").fill(rank === 5 ? "test" : "2400");
    else if (rank === 74)
      await demo.locator("input").setInputFiles({
        name: "sample.txt",
        mimeType: "text/plain",
        buffer: Buffer.from("demo"),
      });
    else if (rank === 26)
      await demo.getByText("Item 1", { exact: true }).waitFor();
    console.log("demo", rank);
  }
  await p.emulateMedia({ reducedMotion: "reduce" });
  await go("top-100/");
  await p
    .getByRole("button", { name: "Bookmark next-js", exact: true })
    .click();
  await p.getByRole("button", { name: "Compare Next.js", exact: true }).click();
  await p.getByRole("button", { name: "Compare Zustand", exact: true }).click();
  await go("compare/");
  await p.getByText("Copy comparison link").waitFor();
  await go("progress/");
  const download = p.waitForEvent("download");
  await click("Export JSON");
  let file = await (await download).path();
  p.once("dialog", (d) => d.accept());
  await click("Reset");
  await p.locator("input[type=file]").setInputFiles(file);
  await p
    .getByRole("button", { name: "Bookmark next-js", exact: true })
    .waitFor();
  await go("interview/#zod-2");
  await p.locator("#zod-2 .answer").waitFor();
  console.log("backup, restore, deep link and bookmarks passed");
  await go("categories/");
  await click("Collapse all");
  if (await p.locator(".row").count()) throw Error("Collapse failed");
  await click("Expand all");
  await go("top-100/");
  await click("Grid view");
  await p.locator(".grid").waitFor();
  await p.getByRole("searchbox").fill("nothingmatches");
  await p.getByText("No libraries match.").waitFor();
  await p.goBack();
  await p.locator(".row").first().waitFor();
  await p.getByRole("button", { name: /Search ⌘ K/ }).focus();
  await p.keyboard.press("Enter");
  await p.keyboard.press("Escape");
  await p.waitForTimeout(160);
  console.log(
    "restored focus",
    await p.evaluate(() => document.activeElement.getAttribute("aria-label")),
  );
  await p.setViewportSize({ width: 375, height: 820 });
  await go("interview/");
  await click("Filters");
  await p.locator("dialog select").first().selectOption("3");
  await click("Close");
  await p.getByText("93 questions").waitFor();
  await go("library/react-testing-library/");
  await p.locator("body").evaluate((e) => (e.style.zoom = "2"));
  await p.screenshot({ path: "/tmp/zoom.png" });
  console.log("filters, keyboard and navigation passed");
} finally {
  await b.close();
  server.close();
}
