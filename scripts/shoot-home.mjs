/**
 * Captures the home page at key sections for visual QA.
 *   node scripts/shoot-home.mjs [baseUrl]
 */
import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";

const BASE = process.argv[2] ?? "http://localhost:3000";
const OUT = process.env.SHOT_DIR ?? "/tmp/opencode/home";
await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
});

const page = await browser.newPage();
const problems = [];
page.on("pageerror", (error) => problems.push(`pageerror: ${error.message}`));
page.on("response", (response) => {
  if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
});

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function capture(name, viewport, selector) {
  await page.setViewport(viewport);
  await page.goto(`${BASE}/`, { waitUntil: "networkidle0" });
  await wait(1400);

  if (selector) {
    await page.evaluate((sel) => {
      const target = document.querySelector(sel);
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top, behavior: "instant" });
      }
    }, selector);
    await wait(1100);
  }

  await page.screenshot({ path: `${OUT}/${name}.png` });
  console.log("saved", name);
}

await capture("desktop-top", { width: 1440, height: 1000 });
await capture("desktop-intro", { width: 1440, height: 1000 }, "#about");
await capture("desktop-services", { width: 1440, height: 1100 }, "#services");
await capture("desktop-work", { width: 1440, height: 1100 }, "#work");
await capture("desktop-approach", { width: 1440, height: 1000 }, "#approach");
await capture(
  "desktop-philosophy",
  { width: 1440, height: 900 },
  "section.bg-invert",
);
await capture("desktop-contact", { width: 1440, height: 1100 }, "#contact");

await capture("mobile-top", { width: 390, height: 844 });
await capture("mobile-services", { width: 390, height: 900 }, "#services");
await capture("mobile-work", { width: 390, height: 900 }, "#work");
await capture("mobile-contact", { width: 390, height: 900 }, "#contact");

const audit = await page.evaluate(() => ({
  title: document.title,
  h1: Array.from(document.querySelectorAll("h1")).map((el) => el.textContent?.slice(0, 60)),
  h1Count: document.querySelectorAll("h1").length,
  images: Array.from(document.images).map((img) => ({
    src: img.currentSrc.split("/").pop(),
    natural: `${img.naturalWidth}x${img.naturalHeight}`,
  })),
  unlabeled: Array.from(document.querySelectorAll("input,select,textarea")).filter(
    (el) => !el.labels?.length && !el.getAttribute("aria-label") && el.type !== "hidden",
  ).length,
  emptyLinks: Array.from(document.querySelectorAll("a")).filter((a) => !a.textContent?.trim() && !a.getAttribute("aria-label")).length,
}));

console.log(JSON.stringify({ audit, problems }, null, 2));
await browser.close();
