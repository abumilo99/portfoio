/**
 * Navigation and interaction checks for the home page and site header.
 *   node scripts/verify-home.mjs [baseUrl]
 */
import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";

await mkdir("/tmp/opencode/home", { recursive: true });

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

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await page.goto(`${BASE}/`, { waitUntil: "networkidle0" });
await wait(1200);

const trigger = "header button[aria-controls='mobile-menu']";
const before = await page.evaluate(() => ({
  overflow: document.body.style.overflow,
  menu: Boolean(document.querySelector("#mobile-menu")),
}));

await page.click(trigger);
await wait(400);
const open = await page.evaluate(() => ({
  overflow: document.body.style.overflow,
  menu: Boolean(document.querySelector("#mobile-menu")),
  expanded: document
    .querySelector("header button[aria-controls='mobile-menu']")
    ?.getAttribute("aria-expanded"),
  links: Array.from(document.querySelectorAll("#mobile-menu a")).map((a) =>
    a.textContent?.trim(),
  ),
}));
await page.screenshot({ path: "/tmp/opencode/home/mobile-menu.png" });

await page.keyboard.press("Escape");
await wait(400);
const afterEscape = await page.evaluate(() => ({
  overflow: document.body.style.overflow,
  menu: Boolean(document.querySelector("#mobile-menu")),
}));

// Following a nav item should close the overlay and land on the page.
await page.click(trigger);
await wait(300);
await page.evaluate(() => {
  const link = Array.from(document.querySelectorAll("#mobile-menu a")).find((a) =>
    a.textContent?.includes("Services"),
  );
  link?.click();
});
await wait(2000);
const afterNav = await page.evaluate(() => ({
  menu: Boolean(document.querySelector("#mobile-menu")),
  path: window.location.pathname,
  h1: document.querySelector("h1")?.textContent?.trim().slice(0, 60),
}));

// Header CTA on interior pages should route to /contact.
const cta = await page.evaluate(() => {
  const link = Array.from(document.querySelectorAll("header a")).find((a) =>
    a.textContent?.includes("Start a conversation"),
  );
  return link?.getAttribute("href");
});

// Reduced motion should still show all content.
const reduced = await browser.newPage();
await reduced.emulateMediaFeatures([
  { name: "prefers-reduced-motion", value: "reduce" },
]);
await reduced.goto(`${BASE}/about`, { waitUntil: "networkidle0" });
await wait(700);
const reducedVisible = await reduced.evaluate(() => {
  const target = document.querySelector(".reveal");
  if (!target) return "no reveal nodes";
  const style = getComputedStyle(target);
  return { opacity: style.opacity, transform: style.transform };
});

console.log(
  JSON.stringify({ before, open, afterEscape, afterNav, headerCta: cta, reducedVisible, errors }, null, 2),
);
await browser.close();
