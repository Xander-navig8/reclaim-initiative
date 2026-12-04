// Keyboard script (brief §6.4): Tab order from page load and the menu
// focus-trap / Escape-returns-focus behaviour.
//   node keyboard.mjs --dist <dist> [--route /] [--width 1440]
import { serveDist, launch, newPage, gotoRoute, arg } from "./lib.mjs";

const dist = arg("dist");
const route = arg("route", "/");
const width = parseInt(arg("width", "1440"), 10);
if (!dist) { console.error("usage: node keyboard.mjs --dist <dist> [--route /] [--width 1440]"); process.exit(2); }

const describe = () =>
  document.activeElement
    ? `${document.activeElement.tagName.toLowerCase()}${document.activeElement.id ? "#" + document.activeElement.id : ""} "${(document.activeElement.getAttribute("aria-label") || document.activeElement.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40)}" visible=${(() => { const r = document.activeElement.getBoundingClientRect(); const cs = getComputedStyle(document.activeElement); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.opacity !== "0" && !document.activeElement.closest('[aria-hidden="true"]'); })()}`
    : "none";

const { origin, close } = await serveDist(dist);
const browser = await launch();
const page = await newPage(browser, { width, height: 900, allowOrigin: origin });
await gotoRoute(page, origin, route);

console.log(`Tab sequence on ${route} @${width}:`);
const seq = [];
for (let i = 0; i < 12; i++) {
  await page.keyboard.press("Tab");
  const d = await page.evaluate(describe);
  seq.push(d);
  console.log(`  ${i + 1}. ${d}`);
}
const hiddenHit = seq.filter((s) => s.includes("visible=false")).length;
console.log(hiddenHit ? `FAIL: ${hiddenHit} focus stops on invisible elements` : "ok: every focus stop is visible");

// Menu: open with keyboard, check focus enters, Tab trap, Escape returns.
const menuBtn = await page.$('button[aria-controls="site-menu"]');
if (menuBtn) {
  await menuBtn.focus();
  await page.keyboard.press("Enter");
  await new Promise((r) => setTimeout(r, 400));
  const inMenu = await page.evaluate(() => !!document.activeElement.closest('[role="dialog"]'));
  console.log(`menu open: focus inside dialog = ${inMenu}`);
  const n = await page.evaluate(() => document.querySelectorAll('[role="dialog"] a, [role="dialog"] button').length);
  let stayed = true;
  for (let i = 0; i < n + 2; i++) {
    await page.keyboard.press("Tab");
    if (!(await page.evaluate(() => !!document.activeElement.closest('[role="dialog"]')))) { stayed = false; break; }
  }
  console.log(`tab trap over ${n + 2} presses: ${stayed ? "ok" : "FAIL (focus escaped)"}`);
  await page.keyboard.down("Shift"); await page.keyboard.press("Tab"); await page.keyboard.up("Shift");
  const backInside = await page.evaluate(() => !!document.activeElement.closest('[role="dialog"]'));
  console.log(`shift+tab stays inside: ${backInside ? "ok" : "FAIL"}`);
  await page.keyboard.press("Escape");
  await new Promise((r) => setTimeout(r, 300));
  const returned = await page.evaluate(() => document.activeElement === document.querySelector('button[aria-controls="site-menu"]'));
  const closed = await page.evaluate(() => document.querySelector('button[aria-controls="site-menu"]').getAttribute("aria-expanded") === "false");
  console.log(`escape closes (${closed}) and returns focus to Menu button (${returned}): ${closed && returned ? "ok" : "FAIL"}`);
  const dialogInert = await page.evaluate(() => { const d = document.querySelector('[role="dialog"]'); return d ? d.hasAttribute("inert") : null; });
  console.log(`closed dialog is inert: ${dialogInert}`);
}
await browser.close();
close();
