// Responsive / size report from two snapshots (brief §6.5): small text, small
// tap targets, horizontal overflow, console errors, page titles and h1s.
//   node metrics.mjs --base base-390.json --head head-390.json [--md out.md]
import fs from "node:fs";
import { readJSON, arg } from "./lib.mjs";

const base = readJSON(arg("base"));
const head = readJSON(arg("head"));
const mdPath = arg("md");
const md = [
  `# Metrics @${head.width}px (base → head)`,
  "",
  "| route | text<12px | targets<44 (block / inline) | h-overflow px | console errors | title (head) | h1 (head) |",
  "|---|---|---|---|---|---|---|",
];
let overflowFail = 0;
let smallFail = 0;
for (const route of Object.keys(head.pages)) {
  const b = base.pages[route] || {};
  const h = head.pages[route];
  if (h.horizontalOverflow > 0) overflowFail++;
  if (h.smallTextCount > 0) smallFail++;
  md.push(
    `| ${route} | ${b.smallTextCount ?? "?"} → ${h.smallTextCount} | ${b.smallTargetCount ?? "?"}/${b.smallInlineTargetCount ?? "?"} → ${h.smallTargetCount}/${h.smallInlineTargetCount} | ${b.horizontalOverflow ?? "?"} → ${h.horizontalOverflow} | ${(b.consoleErrors || []).length} → ${h.consoleErrors.length} | ${h.title} | ${h.h1.length ? h.h1.map((s) => s.slice(0, 50)).join(" / ") : "(none)"} |`
  );
}
md.push("", `Routes with horizontal overflow: ${overflowFail}. Routes with text < 12px: ${smallFail}.`);
console.log(md.join("\n"));
if (mdPath) fs.writeFileSync(mdPath, md.join("\n") + "\n");
