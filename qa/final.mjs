import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const browser = await chromium.launch({ channel: "chrome" });
const p = await browser.newPage();
const root = "http://127.0.0.1:8787/Top-React-Libraries/";
try {
  for (const w of [375, 768, 1024, 1440]) {
    await p.setViewportSize({ width: w, height: 900 });
    for (const path of [
      "",
      "compare/?ids=zustand,redux-toolkit",
      "library/heroui/",
      "interview/",
      "top-100/",
      "categories/",
    ]) {
      await p.goto(root + path);
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(250);
      assert.equal(
        await p.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
        0,
        path + w,
      );
      if (!path)
        console.log(
          w,
          "home identical",
          fs.readFileSync("qa/home" + w + ".png").equals(await p.screenshot()),
        );
      if (path.startsWith("compare"))
        await p.screenshot({ path: "qa/compare" + w + ".png" });
      if (path.startsWith("library")) {
        await p.getByRole("button", { name: /Does a HeroUI/ }).click();
        await p.waitForTimeout(380);
        await p.locator(".question .answer").waitFor();
        await p.screenshot({ path: "qa/library" + w + ".png" });
      }
    }
  }
} finally {
  await browser.close();
}
