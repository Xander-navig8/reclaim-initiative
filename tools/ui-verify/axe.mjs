// axe-core run on the brief's a11y page list at 1440 and 390 (brief §6.4).
//   node axe.mjs --dist <dist> [--out report.json] [--md report.md]
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { serveDist, launch, newPage, gotoRoute, AXE_ROUTES, writeJSON, arg } from "./lib.mjs";

const require = createRequire(import.meta.url);
const axeSource = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

const dist = arg("dist");
const out = arg("out");
const mdPath = arg("md");
if (!dist) { console.error("usage: node axe.mjs --dist <dist> [--out report.json] [--md report.md]"); process.exit(2); }

const { origin, close } = await serveDist(dist);
const browser = await launch();
const results = [];
for (const width of [1440, 390]) {
  const page = await newPage(browser, { width, height: width < 600 ? 844 : 900, allowOrigin: origin });
  for (const route of AXE_ROUTES) {
    await gotoRoute(page, origin, route);
    // Let the hero entrance animations finish (opacity affects contrast math).
    await new Promise((r) => setTimeout(r, 1800));
    await page.evaluate(axeSource);
    const r = await page.evaluate(async () => {
      const res = await window.axe.run(document, { resultTypes: ["violations"] });
      return res.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length, sample: v.nodes.slice(0, 3).map((n) => n.target.join(" ")) }));
    });
    results.push({ route, width, violations: r });
    const sc = r.filter((v) => v.impact === "serious" || v.impact === "critical");
    console.log(`${width} ${route}: ${r.length} violation types (${sc.length} serious/critical)` + (r.length ? " — " + r.map((v) => `${v.id}[${v.impact}]×${v.nodes}`).join(", ") : ""));
  }
  await page.close();
}
await browser.close();
close();
if (out) writeJSON(out, results);
if (mdPath) {
  const md = ["| width | route | violations (id[impact]×nodes) |", "|---|---|---|"];
  for (const r of results) md.push(`| ${r.width} | ${r.route} | ${r.violations.length ? r.violations.map((v) => `${v.id}[${v.impact}]×${v.nodes}`).join(", ") : "none"} |`);
  fs.mkdirSync(path.dirname(mdPath), { recursive: true });
  fs.writeFileSync(mdPath, md.join("\n") + "\n");
}
