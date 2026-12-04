// Snapshot every route of a built `dist` folder: text tokens, digit multiset,
// marker counts, small-text / tap-target / overflow metrics, console errors.
//
//   node snapshot.mjs --dist /tmp/ui-verify/base/dist --out /tmp/ui-verify/base.json [--width 1440] [--only static|chapters]
import {
  serveDist, launch, newPage, gotoRoute, allRoutes, PAGE_SCAN, digitsOf, writeJSON, arg,
} from "./lib.mjs";

const dist = arg("dist");
const out = arg("out");
const width = parseInt(arg("width", "1440"), 10);
const only = arg("only", "all");
if (!dist || !out) {
  console.error("usage: node snapshot.mjs --dist <dist> --out <file.json> [--width 1440] [--only static|chapters]");
  process.exit(2);
}

const { origin, close } = await serveDist(dist);
const browser = await launch();
const routes = await allRoutes();
const list = only === "static" ? routes.static : only === "chapters" ? routes.chapters : [...routes.static, ...routes.chapters];

const result = { dist, width, pages: {} };
const page = await newPage(browser, { width, height: width < 600 ? 844 : 900, allowOrigin: origin });
for (const route of list) {
  const t0 = Date.now();
  const errors = await gotoRoute(page, origin, route);
  const scan = await page.evaluate(PAGE_SCAN);
  result.pages[route] = {
    ...scan,
    finalPath: await page.evaluate(() => location.pathname),
    digits: digitsOf(scan.text),
    consoleErrors: errors,
    ms: Date.now() - t0,
  };
  process.stdout.write(`${route} ${result.pages[route].ms}ms text=${scan.text.length} small=${scan.smallTextCount} overflow=${scan.horizontalOverflow} errs=${errors.length}\n`);
}
await browser.close();
close();
writeJSON(out, result);
console.log(`wrote ${out} (${Object.keys(result.pages).length} pages)`);
