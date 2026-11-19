#!/usr/bin/env node
/**
 * Prerender every route to static HTML so crawlers (and no-JS visitors) get
 * real content, per-page <title>/<meta>/canonical, and an HTTP 200 on
 * GitHub Pages instead of the 404.html redirect.
 *
 * Run after `vite build`:   node scripts/prerender.mjs
 * Chrome is auto-detected; override with CHROME_PATH. If no browser is found
 * the script warns and exits 0, leaving the normal SPA build untouched.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { preview } from "vite";
import puppeteer from "puppeteer-core";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

const ROUTES = ["/", "/about", "/projects", "/services", "/blog", "/testimonials", "/contact"];

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);

const executablePath = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!executablePath) {
  console.warn("⚠️  No Chrome/Edge found (set CHROME_PATH). Skipping prerender; SPA build is unchanged.");
  process.exit(0);
}
if (!fs.existsSync(path.join(dist, "index.html"))) {
  console.error("❌ dist/index.html not found. Run `npm run build` first.");
  process.exit(1);
}

const server = await preview({
  root,
  logLevel: "error",
  preview: { port: 4173, strictPort: false, host: "127.0.0.1", open: false },
});
const origin = server.resolvedUrls.local[0].replace(/\/$/, "");
const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

const BLOCKED = /googletagmanager\.com|google-analytics\.com|doubleclick\.net/;
let failed = false;

try {
  for (const route of ROUTES) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    await page.setRequestInterception(true);
    page.on("request", (req) => (BLOCKED.test(req.url()) ? req.abort() : req.continue()));

    try {
      await page.goto(origin + route, { waitUntil: "domcontentloaded", timeout: 30000 });
      // Past the startup <Loader/> and the lazy-route <RouteLoader/>.
      await page.waitForFunction(
        () => {
          const main = document.querySelector("main");
          return !!main && !main.querySelector(".loading-icon-rotate") && main.innerText.length > 300;
        },
        { timeout: 30000 }
      );
      await new Promise((r) => setTimeout(r, 1500)); // let effects/meta settle

      const html = await page.evaluate(() => {
        // Show scroll-reveal content in the static HTML (React re-renders it on load).
        document.querySelectorAll(".split-reveal").forEach((e) => e.classList.add("split-revealed"));
        document.querySelectorAll(".slide-in,.fade-up,.reveal-wipe").forEach((e) => e.classList.add("is-in"));
        // Time-dependent UI (e.g. the live clock) must not be frozen into static HTML.
        document.querySelectorAll("[data-prerender-skip]").forEach((e) => e.remove());
        // GTM's inline loader runs again in real browsers; drop the node it injected here.
        document
          .querySelectorAll('script[src*="googletagmanager.com"]')
          .forEach((s) => s.remove());
        return "<!DOCTYPE html>\n" + document.documentElement.outerHTML;
      });

      const outFile =
        route === "/" ? path.join(dist, "index.html") : path.join(dist, route.slice(1), "index.html");
      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      fs.writeFileSync(outFile, html);

      const title = await page.title();
      console.log(`✅ ${route.padEnd(14)} ${(html.length / 1024).toFixed(0)} KB  "${title}"`);
    } catch (err) {
      failed = true;
      console.error(`❌ ${route}: ${err.message}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
  await new Promise((r) => server.httpServer.close(r));
}

// Stale precompressed copies of the old index.html would no longer match.
for (const f of ["index.html.br", "index.html.gz"]) {
  fs.rmSync(path.join(dist, f), { force: true });
}

if (failed) {
  console.error("Some routes failed to prerender; their pages fall back to the SPA via 404.html.");
  process.exit(1);
}
console.log(`\nPrerendered ${ROUTES.length} routes.`);
