/**
 * Captures the home page in light mode for visual QA.
 * Theme is stored in localStorage under "theme".
 *
 *   node scripts/shoot-light.mjs [baseUrl]
 */
import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";

const BASE = process.argv[2] ?? "http://localhost:3000";
const OUT = process.env.SHOT_DIR ?? "/tmp/opencode/home-light";
await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
});

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function capture(name, viewport, selector) {
  const page = await browser.newPage();
  const problems = [];
  page.on("pageerror", (error) => problems.push(`pageerror: ${error.message}`));
  page.on("response", (response) => {
    if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
  });

  await page.evaluateOnNewDocument(() => localStorage.setItem("theme", "light"));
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
  const theme = await page.evaluate(() => document.documentElement.className);
  console.log("saved", name, theme, problems.length ? problems : "");
  await page.close();
}

await capture("desktop-top", { width: 1440, height: 1000 });
await capture("desktop-services", { width: 1440, height: 1100 }, "#services");
await capture("desktop-work", { width: 1440, height: 1100 }, "#work");
await capture("desktop-philosophy", { width: 1440, height: 900 }, "section.bg-invert");
await capture("desktop-contact", { width: 1440, height: 1100 }, "#contact");
await capture("mobile-top", { width: 390, height: 844 });

await browser.close();
