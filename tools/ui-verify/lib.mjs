// Shared helpers for the ui-verify harness: static SPA server, browser launch,
// route list, and the DOM scans that every script reuses.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import puppeteer from "puppeteer-core";

export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const REPO = path.resolve(HERE, "..", "..");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json",
};

// Serve a Vite `dist` folder with SPA fallback to index.html.
export function serveDist(distDir, port = 0) {
  const index = path.join(distDir, "index.html");
  const server = http.createServer((req, res) => {
    const url = decodeURIComponent((req.url || "/").split("?")[0]);
    let file = path.join(distDir, url);
    if (!file.startsWith(distDir)) {
      res.writeHead(403);
      return res.end();
    }
    // Vercel analytics/speed-insights scripts do not exist in a static build;
    // answer 404 instead of the SPA fallback so they do not log syntax errors.
    if (url.startsWith("/_vercel/")) {
      res.writeHead(204);
      return res.end();
    }
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = index;
    const ext = path.extname(file);
    res.writeHead(200, { "content-type": MIME[ext] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(port, "127.0.0.1", () => {
      const { port: p } = server.address();
      resolve({ server, origin: `http://127.0.0.1:${p}`, close: () => server.close() });
    });
  });
}

export function chromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    "/usr/local/bin/google-chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean);
  for (const c of candidates) if (fs.existsSync(c)) return c;
  throw new Error("No Chrome found; set CHROME_PATH");
}

export async function launch() {
  return puppeteer.launch({
    executablePath: chromePath(),
    headless: true,
    args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage", "--font-render-hinting=none"],
  });
}

// Block every request that does not go to the local server so third-party
// hosts (member photos, analytics) cannot stall network-idle.
export async function newPage(browser, { width = 1440, height = 900, allowOrigin, reducedMotion = false, colorScheme = "dark" } = {}) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  // Headless Chrome defaults to a light colour scheme; the site follows
  // prefers-color-scheme on chapter pages, so pin it (dark unless asked).
  await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: colorScheme }]);
  await page.setRequestInterception(true);
  page.on("request", (req) => {
    const u = req.url();
    // Empty 204 rather than abort: an aborted image/script logs a console
    // error that the real site never produces.
    if (allowOrigin && !u.startsWith(allowOrigin) && !u.startsWith("data:")) return req.respond({ status: 204, body: "" });
    return req.continue();
  });
  if (reducedMotion) {
    await page.emulateMediaFeatures([
      { name: "prefers-reduced-motion", value: "reduce" },
      { name: "prefers-color-scheme", value: colorScheme },
    ]);
  }
  return page;
}

export async function gotoRoute(page, origin, route) {
  const errors = [];
  const onConsole = (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  };
  const onErr = (e) => errors.push(String(e));
  page.on("console", onConsole);
  page.on("pageerror", onErr);
  await page.goto(origin + route, { waitUntil: "networkidle0", timeout: 120000 });
  // Give React a tick for lazy routes / effects.
  await page.waitForFunction(() => document.querySelector("main, footer"), { timeout: 30000 }).catch(() => {});
  await new Promise((r) => setTimeout(r, 250));
  page.off("console", onConsole);
  page.off("pageerror", onErr);
  return errors;
}

// Static routes from src/App.jsx plus every chapter slug.
export async function allRoutes() {
  const slugsMod = await import(pathToFileURL(path.join(REPO, "src/data/chapter-slugs.js")).href);
  const chapters = Object.keys(slugsMod.CHAPTER_SLUGS)
    .map((n) => parseInt(n, 10))
    .sort((a, b) => a - b)
    .map((n) => slugsMod.chapterPath(n));
  return { static: STATIC_ROUTES, chapters, total: slugsMod.TOTAL_CHAPTERS };
}

export const STATIC_ROUTES = [
  "/",
  "/five-pillar-test",
  "/reclamations",
  "/platform",
  "/impact",
  "/analysis",
  "/fiscal",
  "/healthcare",
  "/housing",
  "/wages",
  "/inflation",
  "/favorability",
  "/novelty",
  "/implementation",
  "/candidates",
  "/scorecard",
  "/economy",
  "/employment",
  "/government-trust",
  "/taxation",
  // Added in release-v3 (issue search, accountability, About, live port).
  "/about",
  "/search",
  "/issues",
  "/issues/health-costs",
  "/scorecard/methodology",
  "/scorecard/my-reps",
  "/scorecard/member/C000127",
  "/money-map",
];

// Pages screenshotted / axe-checked (brief §4 Phase 0 and §6.4).
export const SHOT_ROUTES = [
  "/",
  "/platform",
  "/chapter/1",
  "/chapter/4",
  // Pending-poll chapter (new Ch 14). Numeric /chapter/14 is a legacy redirect,
  // so the slug is used.
  "/chapter/undivided-allegiance-foreign-influence-dual-loyalty-public-office",
  "/analysis",
  "/impact",
  "/favorability",
  "/five-pillar-test",
  "/reclamations",
  "/candidates",
  "/scorecard",
  // Household Impact rollup (Dec 2026): every chart page at 1440 and 390.
  "/economy",
  "/fiscal",
  "/taxation",
  "/healthcare",
  "/housing",
  "/wages",
  "/government-trust",
  "/employment",
  "/inflation",
];

export const AXE_ROUTES = ["/", "/platform", "/chapter/4", "/analysis", "/five-pillar-test", "/candidates", "/about", "/issues", "/issues/health-costs", "/search", "/scorecard", "/scorecard/methodology", "/money-map", "/fiscal", "/implementation",
  // Household Impact rollup (Dec 2026) chart pages.
  "/impact", "/economy", "/taxation", "/healthcare", "/housing", "/wages", "/government-trust", "/employment", "/inflation"];

// Runs inside the page. Returns text, digit multiset, marker counts and the
// layout metrics the brief asks for (§6.1, §6.2, §6.5).
export const PAGE_SCAN = `(() => {
  const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE"]);
  const tokens = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      let p = n.parentElement;
      while (p) { if (SKIP.has(p.tagName)) return NodeFilter.FILTER_REJECT; p = p.parentElement; }
      return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  while (walker.nextNode()) tokens.push(walker.currentNode.nodeValue.replace(/\\s+/g, " ").trim());
  // Form control values/placeholders are not text nodes; include placeholders so
  // the diff sees them, and option labels are text nodes already.
  document.querySelectorAll("[placeholder]").forEach((el) => tokens.push(el.getAttribute("placeholder")));
  const text = tokens.join(" ").replace(/\\s+/g, " ").trim();
  const innerText = (document.body.innerText || "").replace(/\\s+/g, " ").trim();

  const markers = {};
  for (const m of ["[TO FILL", "[estimate]", "[design choice]", "Pending poll", "New Chapter", "Re-Anchored", "TBD", "[COPY OPTION"]) {
    markers[m] = text.split(m).length - 1;
  }

  const vis = (el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none";
  };
  const small = [];
  const seen = new Set();
  const w2 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w2.nextNode()) {
    const n = w2.currentNode;
    if (!n.nodeValue.trim()) continue;
    const el = n.parentElement;
    if (!el || SKIP.has(el.tagName) || seen.has(el)) continue;
    seen.add(el);
    if (!vis(el)) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < 12) small.push({ fs, tag: el.tagName, text: n.nodeValue.trim().slice(0, 40) });
  }

  const targets = [];
  document.querySelectorAll("a[href], button, input, select, textarea, summary, [role=button], [role=tab]").forEach((el) => {
    if (!vis(el)) return;
    if (el.closest("[inert]")) return;
    const cs = getComputedStyle(el);
    if (cs.pointerEvents === "none") return;
    const r = el.getBoundingClientRect();
    const inline = cs.display === "inline" && el.closest("p, li, td, span, figcaption, small");
    if (r.width < 44 || r.height < 44) targets.push({ w: Math.round(r.width), h: Math.round(r.height), tag: el.tagName, inline: !!inline, text: (el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 40) });
  });

  const doc = document.documentElement;
  const overflow = Math.max(doc.scrollWidth, document.body.scrollWidth) - doc.clientWidth;

  return {
    title: document.title,
    h1: Array.from(document.querySelectorAll("h1")).map((h) => h.textContent.trim()),
    text,
    innerText,
    markers,
    smallTextCount: small.length,
    smallText: small.slice(0, 12),
    smallTargetCount: targets.filter((t) => !t.inline).length,
    smallInlineTargetCount: targets.filter((t) => t.inline).length,
    smallTargets: targets.filter((t) => !t.inline).slice(0, 12),
    horizontalOverflow: overflow,
    pageHeight: doc.scrollHeight,
  };
})()`;

export function digitsOf(text) {
  return (text.match(/[\d][\d,.\u2009]*%?|\$[\d.,]+[KMBT]?/g) || []).map((s) => s.replace(/[.,]+$/, ""));
}

export function multiset(arr) {
  const m = new Map();
  for (const a of arr) m.set(a, (m.get(a) || 0) + 1);
  return m;
}

export function multisetDiff(a, b) {
  const ma = multiset(a);
  const mb = multiset(b);
  const onlyA = [];
  const onlyB = [];
  for (const [k, v] of ma) {
    const d = v - (mb.get(k) || 0);
    if (d > 0) onlyA.push(`${k}×${d}`);
  }
  for (const [k, v] of mb) {
    const d = v - (ma.get(k) || 0);
    if (d > 0) onlyB.push(`${k}×${d}`);
  }
  return { onlyA, onlyB };
}

export function readJSON(p) {
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

export function writeJSON(p, data) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(data, null, 1));
}

export function arg(name, dflt) {
  const i = process.argv.indexOf(`--${name}`);
  if (i === -1) return dflt;
  const v = process.argv[i + 1];
  return v === undefined || v.startsWith("--") ? true : v;
}
