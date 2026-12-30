// Chart redesign (household rollup brief §6–§7): every rendered chart has a
// non-empty aria-label that states a takeaway and a source line under it,
// every Reclaim series flagged `estimate` renders dashed (lines) or hatched
// (bars), and the empty state is used where a model is pending.
//
// The pages are bundled with esbuild (already a vite dependency) and
// rendered with react-dom/server inside a StaticRouter, so this runs under
// `node --test` without a browser.
import { test, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { ROOT } from "./helpers.mjs";

const PAGES = {
  "/impact": "src/pages/ImpactPage.jsx",
  "/analysis": "src/pages/Analysis.jsx",
  "/economy": "src/pages/Economy.jsx",
  "/fiscal": "src/pages/Fiscal.jsx",
  "/healthcare": "src/pages/Healthcare.jsx",
  "/housing": "src/pages/Housing.jsx",
  "/wages": "src/pages/Wages.jsx",
  "/government-trust": "src/pages/GovernmentTrust.jsx",
  "/employment": "src/pages/Employment.jsx",
  "/inflation": "src/pages/Inflation.jsx",
  "/taxation": "src/pages/Taxation.jsx",
};

let html = {};

before(async () => {
  const esbuild = await import("esbuild");
  // Inside the repo (gitignored) so the externalised react / react-router
  // imports resolve from node_modules; removed after the render.
  const cacheDir = path.join(ROOT, "node_modules", ".cache");
  fs.mkdirSync(cacheDir, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(cacheDir, "reclaim-charts-"));
  const entry = path.join(tmp, "entry.jsx");
  const imports = Object.entries(PAGES)
    .map(([route, file], i) => `import P${i} from ${JSON.stringify(path.join(ROOT, file))};`)
    .join("\n");
  const map = Object.keys(PAGES)
    .map((route, i) => `  ${JSON.stringify(route)}: P${i},`)
    .join("\n");
  fs.writeFileSync(
    entry,
    `import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
${imports}
const PAGES = {
${map}
};
export function render(route) {
  const Page = PAGES[route];
  return renderToStaticMarkup(React.createElement(StaticRouter, { location: route }, React.createElement(Page)));
}
`,
  );
  const out = path.join(tmp, "bundle.mjs");
  await esbuild.build({
    entryPoints: [entry],
    bundle: true,
    format: "esm",
    platform: "node",
    target: "node20",
    outfile: out,
    jsx: "automatic",
    absWorkingDir: ROOT,
    nodePaths: [path.join(ROOT, "node_modules")],
    // react-dom/server pulls in node builtins through require(); keep them external.
    external: ["react", "react-dom", "react-dom/server", "react-router", "react-router-dom", "stream", "util", "node:*"],
    loader: { ".css": "empty", ".svg": "dataurl", ".png": "dataurl", ".jpg": "dataurl", ".woff2": "empty", ".woff": "empty" },
    define: { "import.meta.env.DEV": "false", "import.meta.env.PROD": "true", "import.meta.env.MODE": '"test"', "import.meta.env.BASE_URL": '"/"' },
    logLevel: "silent",
  });
  // ShareBanner reads window.location during render; give it a stub.
  globalThis.window = globalThis.window || { location: { href: "https://example.test/", origin: "https://example.test", pathname: "/" }, matchMedia: () => ({ matches: true, addEventListener() {}, removeEventListener() {} }), addEventListener() {}, removeEventListener() {} };
  const mod = await import(pathToFileURL(out).href);
  for (const route of Object.keys(PAGES)) {
    globalThis.window.location.pathname = route;
    html[route] = mod.render(route);
  }
  fs.rmSync(tmp, { recursive: true, force: true });
});

// Minimal attribute scan on the static markup.
const tags = (markup, re) => [...markup.matchAll(re)].map((m) => m[0]);
const attr = (tag, name) => {
  const m = new RegExp(`\\s${name}="([^"]*)"`).exec(tag);
  return m ? m[1] : null;
};

test("every rendered chart (role=img) has a non-empty aria-label with a takeaway or pending state", () => {
  const bad = [];
  let total = 0;
  for (const [route, markup] of Object.entries(html)) {
    for (const tag of tags(markup, /<(svg|div|span)\b[^>]*\brole="img"[^>]*>/g)) {
      total++;
      const label = attr(tag, "aria-label");
      if (!label || label.trim().length < 10) bad.push(`${route}: ${tag.slice(0, 120)}`);
    }
  }
  // Before PAAT-43 the count included the party direction chips (role=img);
  // the pages now draw about 35 real charts.
  assert.ok(total >= 30, `expected many charts, found ${total}`);
  assert.deepEqual(bad, [], bad.join("\n"));
});

test("every chart figure has a source line (≥12px, --fg-muted) and the Show the numbers toggle where there is data", () => {
  for (const [route, markup] of Object.entries(html)) {
    const figures = markup.split('<figure class="chart-figure"').length - 1;
    const sources = (markup.match(/class="chart-source"/g) || []).length;
    assert.ok(figures > 0, `${route} renders chart figures`);
    assert.equal(sources, figures, `${route}: ${figures} figures, ${sources} source lines`);
    // Source lines never go below 12px and use the muted token.
    for (const tag of tags(markup, /<p class="chart-source"[^>]*>/g)) {
      const px = Number((tag.match(/font-size:(\d+(?:\.\d+)?)px/) || [])[1]);
      assert.ok(px >= 12, `${route}: chart-source font-size ${px}px is below 12px`);
      assert.match(tag, /color:var\(--fg-muted\)/);
    }
    assert.ok((markup.match(/class="chart-numbers-toggle"/g) || []).length > 0, `${route} has a numbers toggle`);
  }
});

test("Reclaim estimate series render dashed (lines) or hatched (bars); baselines render solid", () => {
  const all = Object.values(html).join("\n");
  // Dashed Reclaim paths: gold stroke with a dash array.
  const goldPaths = tags(all, /<path\b[^>]*stroke="#F4C430"[^>]*>/g);
  assert.ok(goldPaths.length > 10, "gold (Reclaim) line paths present");
  const solidGold = goldPaths.filter((p) => /stroke-dasharray="none"/.test(p));
  assert.equal(solidGold.length, 0, `Reclaim lines must be dashed/dotted: ${solidGold.slice(0, 2).join("\n")}`);
  // Baseline paths (CBO grey) are solid.
  const greyPaths = tags(all, /<path\b[^>]*stroke="#8B96AB"[^>]*>/g);
  assert.ok(greyPaths.length > 5, "baseline line paths present");
  const dashedGreyFull = greyPaths.filter((p) => /stroke-dasharray="7 5"/.test(p));
  assert.equal(dashedGreyFull.length, 0, "baseline lines are solid (dotted only for labelled extrapolations)");
  // Hatched estimate bars: repeating-linear-gradient fill.
  assert.ok((all.match(/repeating-linear-gradient\(135deg/g) || []).length > 10, "hatched estimate bars/bands present");
  // Shaded bands exist (polygons with the hatch pattern).
  assert.ok(/<polygon[^>]*fill="url\(#hatch-/.test(all), "range bands render with the hatch pattern");
  // The word [estimate] appears in legends.
  assert.ok((all.match(/\[estimate\]/g) || []).length > 20);
});

test("model-pending metrics render the empty state, not a line", () => {
  const impact = html["/impact"];
  assert.ok(/Model pending/.test(impact), "/impact shows Model pending for the cost-of-living metric");
  const economy = html["/economy"];
  assert.match(economy, /Small business growth: model pending/);
  assert.doesNotMatch(economy, /S&amp;P 500 return trajectory across six platforms/);
  assert.doesNotMatch(Object.values(html).join("\n"), /all six platforms/);
});

test("party columns render the modeled middle case as numbers (Year 20 grid), blank 'not modeled' where the party model gives none; party lines drawn in the atlas", () => {
  const analysis = html["/analysis"];
  const cells = (analysis.match(/role="cell"/g) || []).length;
  assert.equal(cells, 21 * 6, "21 metric rows × 6 platform cells");
  // No direction chips anywhere on the page once the numeric columns are on.
  assert.doesNotMatch(analysis, /class="dir-chip/, "no direction chips");
  assert.doesNotMatch(analysis, /not graded/);
  // Year 20 (the default tab): 10 showdown metrics have a party number at
  // Year 20 (× 4 parties); the 8 unmodeled metrics plus wage, GDP growth and
  // healthcare % GDP (Yr 10 only in the party model) say "not modeled".
  const partyCells = (analysis.match(/title="auditor party-platform model, middle case \[estimate\]/g) || []).length;
  const notModeled = (analysis.match(/>not modeled</g) || []).length;
  assert.equal(partyCells, 10 * 4, `party numeric cells at Year 20 (${partyCells})`);
  assert.equal(notModeled, 11 * 4, `8 unmodeled metrics + 3 Yr-10-only metrics × 4 parties (${notModeled})`);
  assert.match(analysis, /title="auditor party-platform model, middle case \[estimate\]; range /, "party cells carry the cautious–as-designed range on hover");
  // The Trend Atlas draws party lines: the debt chart carries the Socialist/DSA
  // off-scale flag, and party colours appear as stroked paths.
  assert.match(analysis, /off scale/);
  for (const color of ["#E63946", "#3B82F6", "#A88BC9", "#E07A5F"]) {
    assert.ok((analysis.match(new RegExp(`<path\\b[^>]*stroke="${color}"`, "g")) || []).length > 0, `party line ${color} drawn`);
  }
  // Party source line under the charts and the grid.
  assert.match(analysis, /auditor party-platform model, Dec 2026, same chains and three cases as the Reclaim integrated model/);
  // Win-count bars: the baseline bar and the four party bars render their segments as text.
  assert.match(analysis, /Reclaim better than baseline/);
  assert.match(analysis, /untested \(Reclaim model pending\)/);
  assert.match(analysis, /Reclaim worse/);
  for (const who of ["Republican", "Democratic", "Libertarian", "Socialist\\/DSA"]) assert.match(analysis, new RegExp(`Reclaim better than ${who}`));
  // Typical family: Year 10 components are numbers, Year 20 components say not stored.
  assert.match(analysis, /Out-of-pocket health costs/);
  assert.match(analysis, /Not stored by the model/);
  // The dangling "$85K P&L table" references are gone.
  assert.doesNotMatch(analysis, /\$85K P&amp;L table/);
  // Modeled SRA net worth by fifth replaces the deck multiples in the headline slot.
  assert.match(analysis, /Net Worth Added Through the SRA/);
  assert.match(analysis, /\+\$39,010/);
});
