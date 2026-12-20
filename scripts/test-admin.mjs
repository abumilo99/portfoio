import puppeteer from "puppeteer-core";
import { readFileSync } from "node:fs";

const env = readFileSync(".env.local", "utf8");
const password = env.match(/^ADMIN_PASSWORD=(.*)$/m)?.[1];
if (!password) throw new Error("No ADMIN_PASSWORD in .env.local");

const base = "http://localhost:3000";
const shot = (name) => `/tmp/opencode/show/${name}.png`;

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--hide-scrollbars"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000 });
page.on("console", (message) => {
  if (message.type() === "error") console.log("console:", message.text());
});
page.on("pageerror", (error) => console.log("pageerror:", error.message));

async function waitPath(check, timeout = 180000) {
  await page.waitForFunction(check, { timeout, polling: 500 });
}

try {
  const anon = await page.goto(`${base}/admin`, { waitUntil: "networkidle2", timeout: 240000 });
  console.log("anonymous /admin:", anon.status());
  await page.screenshot({ path: shot("admin-login") });

  const protectedPage = await page.goto(`${base}/admin/projects/new`, {
    waitUntil: "networkidle2",
    timeout: 240000,
  });
  console.log("anonymous /admin/projects/new:", protectedPage.status(), page.url());

  await page.goto(`${base}/admin`, { waitUntil: "networkidle2", timeout: 240000 });
  await page.type('input[name="password"]', password);
  await page.click('button[type="submit"]');
  await waitPath(() => !document.querySelector('input[name="password"]'));
  console.log("signed in:", page.url());
  await page.screenshot({ path: shot("admin-dashboard") });

  await page.click('a[href="/admin/projects/new"]');
  await waitPath(() => location.pathname === "/admin/projects/new");

  await page.type('input[name="title"]', "Admin Test Project");
  await page.type('input[name="shortTitle"]', "Admin Test");
  await page.type('input[name="category"]', "Testing");
  await page.type('input[name="slug"]', "admin-test-project");
  await page.$eval('input[name="order"]', (el) => {
    el.value = "";
  });
  await page.type('input[name="order"]', "99");
  await page.type('input[name="href"]', "https://example.com/");
  await page.type(
    'textarea[name="summary"]',
    "A temporary record created by the automated admin check to confirm create, edit and delete all work.",
  );
  await page.type(
    'textarea[name="context"]',
    "This record exists only for the duration of the admin test. It is removed before the test finishes, so it never reaches a commit.",
  );
  await page.type('textarea[name="scope"]', "Create a project\nEdit a project\nDelete a project");

  const fileInput = await page.$('input[name="image"]');
  await fileInput.uploadFile("public/work/adesola.jpg");

  await page.click('button[type="submit"]');
  await waitPath(() => location.pathname === "/admin" && location.search.includes("saved="));
  console.log("created:", page.url());
  await page.screenshot({ path: shot("admin-saved") });

  const live = await page.goto(`${base}/work/admin-test-project`, {
    waitUntil: "networkidle2",
    timeout: 240000,
  });
  console.log("new case study:", live.status(), await page.$eval("h1", (el) => el.textContent));

  await page.goto(`${base}/admin`, { waitUntil: "networkidle2", timeout: 240000 });
  await page.click('a[href="/admin/projects/admin-test-project"]');
  await waitPath(() => location.pathname === "/admin/projects/admin-test-project");

  await page.$eval('input[name="title"]', (el) => {
    el.value = "";
  });
  await page.type('input[name="title"]', "Admin Test Project — Edited");
  await page.$eval('textarea[name="summary"]', (el) => {
    el.value = "";
  });
  await page.type(
    'textarea[name="summary"]',
    "An edited summary confirming that the update path writes the record and the case study reflects it.",
  );

  await page.click('button[type="submit"]');
  await waitPath(() => location.pathname === "/admin" && location.search.includes("saved="));
  console.log("edited:", page.url());

  await page.goto(`${base}/work/admin-test-project`, { waitUntil: "networkidle2", timeout: 240000 });
  console.log("edited case study:", await page.$eval("h1", (el) => el.textContent));

  page.on("dialog", (dialog) => dialog.accept());
  await page.goto(`${base}/admin/projects/admin-test-project`, {
    waitUntil: "networkidle2",
    timeout: 240000,
  });
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll("button"));
    const target = buttons.find((button) =>
      (button.textContent ?? "").trim().toLowerCase().includes("delete project"),
    );
    if (!target) throw new Error("Delete button not found");
    target.click();
  });
  await waitPath(() => location.pathname === "/admin" && location.search.includes("deleted="));
  console.log("deleted:", page.url());
  await page.screenshot({ path: shot("admin-deleted") });

  const gone = await page.goto(`${base}/work/admin-test-project`, {
    waitUntil: "networkidle2",
    timeout: 240000,
  });
  console.log("removed case study status:", gone.status());

  await page.goto(`${base}/admin`, { waitUntil: "networkidle2", timeout: 240000 });
  const names = await page.$$eval("li p.font-display", (nodes) => nodes.map((n) => n.textContent));
  console.log("dashboard projects:", names.length, names.join(" | "));
} finally {
  await browser.close();
}
