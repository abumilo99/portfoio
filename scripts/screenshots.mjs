/**
 * Visual QA helper — captures the design system in both themes and on mobile.
 * Requires the production server on :3000 and Chrome at /usr/bin/google-chrome.
 *
 *   node scripts/screenshots.mjs
 */
import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";

const OUT = process.env.SHOT_DIR ?? "/tmp/opencode/shots";
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
});

const page = await browser.newPage();
page.on("console", (message) => {
  if (message.type() === "error") console.log("browser error:", message.text());
});
page.on("pageerror", (error) => console.log("page error:", error.message));

async function shot(name, { width, height }, steps = []) {
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.goto(`${BASE}/design`, { waitUntil: "networkidle0" });
  await wait(1200);
  for (const step of steps) {
    await page.evaluate(step.script);
    await wait(step.wait ?? 700);
  }
  await page.screenshot({ path: `${OUT}/${name}.png` });
  console.log("saved", `${OUT}/${name}.png`);
}

await shot("dark-top", { width: 1440, height: 1000 });

await shot("dark-type", { width: 1440, height: 1100 }, [
  {
    script: () => {
      const sections = Array.from(document.querySelectorAll("section"));
      const type = sections.find((s) => s.textContent?.includes("Design with intention"));
      type?.scrollIntoView({ block: "start", behavior: "instant" });
      window.scrollBy(0, 40);
    },
  },
]);

await shot("dark-components", { width: 1440, height: 1000 }, [
  {
    script: () => {
      const target = document.querySelector("#components");
      target?.scrollIntoView({ block: "center", behavior: "instant" });
    },
  },
]);

await shot("dark-enquiry", { width: 1440, height: 1100 }, [
  {
    script: () => {
      const sections = Array.from(document.querySelectorAll("section"));
      const enquiry = sections.find((s) => s.textContent?.includes("Private enquiry"));
      enquiry?.scrollIntoView({ block: "start", behavior: "instant" });
      window.scrollBy(0, -90);
    },
  },
]);

await shot("light-top", { width: 1440, height: 1000 }, [
  { script: () => document.documentElement.classList.add("light") },
]);

await shot("light-components", { width: 1440, height: 1000 }, [
  { script: () => document.documentElement.classList.add("light") },
  {
    script: () => {
      const target = document.querySelector("#components");
      target?.scrollIntoView({ block: "center", behavior: "instant" });
    },
  },
]);

await shot("mobile-top", { width: 390, height: 844 }, []);

await shot("mobile-components", { width: 390, height: 844 }, [
  {
    script: () => {
      const target = document.querySelector("#components");
      target?.scrollIntoView({ block: "start", behavior: "instant" });
    },
  },
]);

await shot("mobile-enquiry", { width: 390, height: 900 }, [
  {
    script: () => {
      const sections = Array.from(document.querySelectorAll("section"));
      const enquiry = sections.find((s) => s.textContent?.includes("Private enquiry"));
      enquiry?.scrollIntoView({ block: "start", behavior: "instant" });
    },
  },
]);

// A tall capture for overall composition review.
await page.setViewport({ width: 1440, height: 1200, deviceScaleFactor: 1 });
await page.goto(`${BASE}/design`, { waitUntil: "networkidle0" });
await wait(1000);
await page.screenshot({ path: `${OUT}/dark-full.png`, fullPage: true });
console.log("saved", `${OUT}/dark-full.png`);

await browser.close();
