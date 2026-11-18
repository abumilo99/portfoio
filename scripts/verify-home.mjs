/**
 * Mobile navigation and interaction checks.
 *   node scripts/verify-home.mjs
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
page.on("pageerror", (error) => errors.push(error.message));
page.on("response", (response) => {
  if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
});

await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await page.goto(`${BASE}/`, { waitUntil: "networkidle0" });
await new Promise((resolve) => setTimeout(resolve, 1200));

const trigger = "header button[aria-controls='mobile-menu']";
const before = await page.evaluate(() => ({
  overflow: document.body.style.overflow,
  menu: Boolean(document.querySelector("#mobile-menu")),
}));

await page.click(trigger);
await new Promise((resolve) => setTimeout(resolve, 400));
const open = await page.evaluate(() => ({
  overflow: document.body.style.overflow,
  menu: Boolean(document.querySelector("#mobile-menu")),
  expanded: document.querySelector("header button[aria-controls='mobile-menu']")?.getAttribute("aria-expanded"),
  links: Array.from(document.querySelectorAll("#mobile-menu a")).map((a) => a.textContent?.trim()),
}));
await page.screenshot({ path: "/tmp/opencode/home/mobile-menu.png" });

await page.keyboard.press("Escape");
await new Promise((resolve) => setTimeout(resolve, 400));
const afterEscape = await page.evaluate(() => ({
  overflow: document.body.style.overflow,
  menu: Boolean(document.querySelector("#mobile-menu")),
}));

// Anchor navigation closes the overlay and lands on the section.
await page.click(trigger);
await new Promise((resolve) => setTimeout(resolve, 300));
await page.evaluate(() => {
  const link = Array.from(document.querySelectorAll("#mobile-menu a")).find((a) =>
    a.textContent?.includes("Services"),
  );
  link?.click();
});
await new Promise((resolve) => setTimeout(resolve, 1600));
const afterNav = await page.evaluate(() => ({
  menu: Boolean(document.querySelector("#mobile-menu")),
  hash: window.location.hash,
  servicesTop: Math.round(document.querySelector("#services")?.getBoundingClientRect().top ?? -1),
}));

console.log(JSON.stringify({ before, open, afterEscape, afterNav, errors }, null, 2));
await browser.close();
