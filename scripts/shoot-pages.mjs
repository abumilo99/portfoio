/**
 * Visual + structural QA for the interior pages.
 *
 *   node scripts/shoot-pages.mjs [baseUrl]
 *   THEME=light node scripts/shoot-pages.mjs
 */
import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";

const BASE = process.argv[2] ?? "http://localhost:3000";
const THEME = process.env.THEME ?? "dark";
const OUT = process.env.SHOT_DIR ?? `/tmp/opencode/pages${THEME === "light" ? "-light" : ""}`;
await mkdir(OUT, { recursive: true });

const routes = [
  "/services",
  "/services/design",
  "/work",
  "/work/adesola",
  "/approach",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
];

const revealAll = {
  content: ".reveal{opacity:1!important;transform:none!important;transition:none!important}",
};

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
});

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const report = [];

for (const route of routes) {
  const desktop = await browser.newPage();
  const mobile = await browser.newPage();
  const problems = [];

  for (const [label, page] of [
    ["desktop", desktop],
    ["mobile", mobile],
  ]) {
    page.on("pageerror", (error) => problems.push(`${label} pageerror: ${error.message}`));
    page.on("response", (response) => {
      if (response.status() >= 400) {
        problems.push(`${label} ${response.status()} ${response.url()}`);
      }
    });
    if (THEME === "light") {
      await page.evaluateOnNewDocument(() => localStorage.setItem("theme", "light"));
    }
  }

  await desktop.setViewport({ width: 1440, height: 1000 });
  await mobile.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });

  const response = await desktop.goto(`${BASE}${route}`, { waitUntil: "networkidle0" });
  await mobile.goto(`${BASE}${route}`, { waitUntil: "networkidle0" });
  await wait(1000);

  await desktop.addStyleTag(revealAll);
  await mobile.addStyleTag(revealAll);
  await wait(300);

  const audit = await mobile.evaluate(() => ({
    title: document.title,
    h1: document.querySelectorAll("h1").length,
    unlabeled: Array.from(document.querySelectorAll("input,select,textarea")).filter(
      (el) => !el.labels?.length && !el.getAttribute("aria-label") && el.type !== "hidden",
    ).length,
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    brokenImages: Array.from(document.images).filter(
      (img) => !img.complete || img.naturalWidth === 0,
    ).length,
  }));

  const slug = route.replace(/\//g, "_");
  await desktop.screenshot({ path: `${OUT}/${slug}-desktop.png`, fullPage: true });
  await mobile.screenshot({ path: `${OUT}/${slug}-mobile.png`, fullPage: true });

  report.push({
    route,
    status: response?.status(),
    theme: await desktop.evaluate(() => document.documentElement.className),
    ...audit,
    problems: problems.slice(0, 5),
  });

  await desktop.close();
  await mobile.close();
}

console.log(JSON.stringify(report, null, 2));
await browser.close();
