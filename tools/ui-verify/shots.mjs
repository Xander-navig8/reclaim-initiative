// Full-page screenshots of the baseline route list at 1440 and 390.
//   node shots.mjs --dist <dist> --out <dir> [--label before]
import path from "node:path";
import fs from "node:fs";
import { serveDist, launch, newPage, gotoRoute, SHOT_ROUTES, arg } from "./lib.mjs";

const dist = arg("dist");
const out = arg("out");
const label = arg("label", "shot");
if (!dist || !out) { console.error("usage: node shots.mjs --dist <dist> --out <dir> [--label before]"); process.exit(2); }
fs.mkdirSync(out, { recursive: true });

const { origin, close } = await serveDist(dist);
const browser = await launch();
for (const width of [1440, 390]) {
  const page = await newPage(browser, { width, height: width < 600 ? 844 : 900, allowOrigin: origin, reducedMotion: true });
  for (const route of SHOT_ROUTES) {
    await gotoRoute(page, origin, route);
    // Let fonts settle.
    await page.evaluate(() => document.fonts && document.fonts.ready);
    const name = route === "/" ? "home" : route.replace(/^\//, "").replace(/[^a-z0-9]+/gi, "-").slice(0, 60);
    const file = path.join(out, `${label}-${name}-${width}.png`);
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    // Cap very tall pages (scorecard is ~40k px) so files stay reviewable.
    const clipH = Math.min(height, 6000);
    await page.screenshot({ path: file, clip: { x: 0, y: 0, width, height: clipH }, captureBeyondViewport: true });
    console.log(`${file} (${width}x${clipH}${clipH < height ? ` of ${height}` : ""})`);
  }
  await page.close();
}
await browser.close();
close();
