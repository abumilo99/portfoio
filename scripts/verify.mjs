/**
 * Smoke checks for the design system. Run against a live server:
 *   node scripts/verify.mjs [baseUrl]
 */
import puppeteer from "puppeteer-core";

const BASE = process.argv[2] ?? "http://localhost:3000";

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

const page = await browser.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
page.on("response", (response) => {
  if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
});

await page.setViewport({ width: 1440, height: 900 });
await page.goto(`${BASE}/design`, { waitUntil: "networkidle0" });

const before = await page.evaluate(() => document.documentElement.className);
await page.click("header button[aria-pressed]");
await new Promise((resolve) => setTimeout(resolve, 400));

const afterClick = await page.evaluate(() => ({
  classes: document.documentElement.className,
  stored: localStorage.getItem("theme"),
}));

await page.reload({ waitUntil: "networkidle0" });
const afterReload = await page.evaluate(() => ({
  classes: document.documentElement.className,
  buttonLabel: document.querySelector("header button[aria-pressed]")?.textContent?.trim(),
}));

const audit = await page.evaluate(() => ({
  lang: document.documentElement.lang,
  title: document.title,
  robots: document.querySelector('meta[name="robots"]')?.content ?? null,
  h1Count: document.querySelectorAll("h1").length,
  skipLink: Boolean(document.querySelector('a[href="#main"]')),
  unlabeledFields: Array.from(
    document.querySelectorAll("input, select, textarea"),
  ).filter(
    (element) =>
      element.type !== "hidden" &&
      !element.closest("[aria-hidden='true']") &&
      !element.labels?.length &&
      !element.getAttribute("aria-label"),
  ).length,
  iconLinks: Array.from(document.querySelectorAll('link[rel*="icon"]')).map((link) =>
    link.getAttribute("href"),
  ),
  externalLinksWithoutRel: Array.from(document.querySelectorAll('a[target="_blank"]')).filter(
    (link) => !link.rel.includes("noopener"),
  ).length,
}));

// Reset the stored preference so repeat runs start from the default.
await page.evaluate(() => localStorage.removeItem("theme"));

console.log(JSON.stringify({ before, afterClick, afterReload, audit, errors }, null, 2));
await browser.close();
