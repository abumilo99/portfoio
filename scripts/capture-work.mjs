/**
 * Captures 3:2 screenshots of the client sites for the Selected Work section.
 * Only uses publicly reachable pages that you already link to.
 *
 *   node scripts/capture-work.mjs
 */
import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";

const sites = [
  { slug: "olokun", url: "https://www.olokunpsychiatriccentre.com.ng/" },
  { slug: "adesola", url: "https://adesola-dental-medical.vercel.app/" },
  { slug: "people-trust", url: "https://people-trust-charity-donations.vercel.app/" },
];

const OUT = "public/work";
await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
});

for (const site of sites) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 1067, deviceScaleFactor: 1 });
  try {
    await page.goto(site.url, { waitUntil: "networkidle2", timeout: 60000 });
    await new Promise((resolve) => setTimeout(resolve, 2500));
    await page.screenshot({
      path: `${OUT}/${site.slug}.jpg`,
      type: "jpeg",
      quality: 84,
      clip: { x: 0, y: 0, width: 1600, height: 1067 },
    });
    const title = await page.title();
    console.log(`ok   ${site.slug} — ${title}`);
  } catch (error) {
    console.log(`fail ${site.slug} — ${error.message}`);
  } finally {
    await page.close();
  }
}

await browser.close();
