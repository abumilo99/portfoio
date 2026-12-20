import puppeteer from "puppeteer-core";
import { mkdirSync, readFileSync } from "node:fs";

/**
 * Browser smoke test for the AI chat assistant.
 *
 * Requires the dev server on :3000 with a working GEMINI_API_KEY and local
 * chat storage (no Upstash needed). It opens the widget, asks a grounded
 * question and a pricing question, checks the handoff, reloads to confirm the
 * chat survives navigation, checks the mobile layout, then signs in to
 * /admin, reads the transcript and deletes it. The conversation it creates is
 * removed at the end; other transcripts are left alone.
 */

const env = readFileSync(".env.local", "utf8");
const password = env.match(/^ADMIN_PASSWORD=(.*)$/m)?.[1];
if (!password) throw new Error("No ADMIN_PASSWORD in .env.local");

// The 3D hero creates a WebGL context, and Chrome then never reports
// "networkidle" on the home page. Wait for the DOM instead and let the
// selectors below decide when the page is ready.
const base = process.env.CHAT_TEST_BASE ?? "http://localhost:3000";
const shotDir = "/tmp/opencode/show";
mkdirSync(shotDir, { recursive: true });
const shot = (name) => `${shotDir}/${name}.png`;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--hide-scrollbars"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000 });

const consoleErrors = [];
page.on("pageerror", (error) => consoleErrors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") consoleErrors.push(message.text());
});

const messages = () =>
  page.evaluate(() =>
    Array.from(document.querySelectorAll("#ai-assistant-panel [data-role]")).map((element) => ({
      role: element.getAttribute("data-role"),
      text: (element.textContent ?? "").trim(),
    })),
  );

try {
  /* ---------------------------------------------------------------- widget */
  const home = await page.goto(`${base}/`, { waitUntil: "domcontentloaded", timeout: 240000 });
  console.log("home:", home.status());
  await page.waitForSelector('button[aria-label="Open AI assistant"]');
  await page.screenshot({ path: shot("chat-closed") });

  await page.click('button[aria-label="Open AI assistant"]');
  await page.waitForSelector("#ai-assistant-panel");
  await sleep(200);
  console.log(
    "panel open, input focused:",
    await page.evaluate(() => document.activeElement?.id === "ai-chat-input"),
  );
  await page.screenshot({ path: shot("chat-open") });

  // Grounded question via a starter chip.
  await page.evaluate(() => {
    const button = Array.from(document.querySelectorAll("#ai-assistant-panel button")).find(
      (candidate) => (candidate.textContent ?? "").includes("What services"),
    );
    if (!button) throw new Error("Starter chip not found");
    button.click();
  });
  await page.waitForFunction(
    () => {
      const bubbles = Array.from(
        document.querySelectorAll('#ai-assistant-panel [data-role="assistant"]'),
      );
      return bubbles.some(
        (bubble) =>
          /design/i.test(bubble.textContent ?? "") &&
          /maintain/i.test(bubble.textContent ?? "") &&
          /secur/i.test(bubble.textContent ?? ""),
      );
    },
    { timeout: 90000 },
  );
  let thread = await messages();
  console.log("grounded reply:", thread[thread.length - 1].text.replace(/\s+/g, " ").slice(0, 140));
  const handedOffOnFirst = await page.evaluate(() =>
    Boolean(document.querySelector("#ai-assistant-panel")?.textContent?.includes("Talk to Abumilo directly")),
  );
  console.log("ordinary question handed off (should be false):", handedOffOnFirst);
  await page.screenshot({ path: shot("chat-reply") });

  // Pricing question should hand off without inventing a number.
  await page.type("#ai-chat-input", "How much does a website cost?");
  await page.keyboard.press("Enter");
  await page.waitForFunction(
    () => {
      const panel = document.querySelector("#ai-assistant-panel");
      return Boolean(panel?.textContent?.includes("Talk to Abumilo directly"));
    },
    { timeout: 90000 },
  );
  thread = await messages();
  const priceReply = thread[thread.length - 1].text.replace(/\s+/g, " ");
  console.log("price reply:", priceReply.slice(0, 180));
  console.log("price reply quotes a figure:", /(?:₦|N\s?\d|\$|€|£|\b\d[\d,.]*\s?(?:naira|dollars?|usd|ngn)\b)/i.test(priceReply));
  const links = await page.evaluate(() =>
    Array.from(document.querySelectorAll("#ai-assistant-panel a")).map((anchor) =>
      anchor.getAttribute("href"),
    ),
  );
  console.log(
    "handoff links:",
    links.some((href) => href?.startsWith("https://wa.me/")),
    links.some((href) => href?.startsWith("mailto:")),
  );
  await page.screenshot({ path: shot("chat-handoff") });

  const beforeReload = thread.length;

  // The thread survives navigation and a reload (sessionStorage).
  await page.goto(`${base}/work`, { waitUntil: "domcontentloaded", timeout: 240000 });
  await page.waitForSelector('button[aria-label="Open AI assistant"]');
  // Give React a moment to hydrate after the full navigation.
  await sleep(1200);
  await page.click('button[aria-label="Open AI assistant"]');
  await page.waitForSelector("#ai-assistant-panel");
  await sleep(400);
  const afterReload = (await messages()).length;
  console.log("thread restored after navigation:", beforeReload, "->", afterReload);
  if (afterReload !== beforeReload) throw new Error("Chat thread was not restored");

  // Escape closes the panel and returns focus to the toggle.
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.querySelector("#ai-assistant-panel"));
  console.log(
    "escape closed, focus on toggle:",
    await page.evaluate(
      () => document.activeElement?.getAttribute("aria-label") === "Open AI assistant",
    ),
  );

  // Mobile layout.
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.reload({ waitUntil: "domcontentloaded", timeout: 240000 });
  await page.waitForSelector('button[aria-label="Open AI assistant"]');
  await sleep(1200);
  await page.click('button[aria-label="Open AI assistant"]');
  await page.waitForSelector("#ai-assistant-panel");
  await sleep(400);
  const layout = await page.evaluate(() => {
    const panel = document.querySelector("#ai-assistant-panel");
    const rect = panel ? panel.getBoundingClientRect() : null;
    return {
      hasPanel: Boolean(panel),
      rect: rect
        ? { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom, height: rect.height }
        : null,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      viewport: { width: window.innerWidth, height: window.innerHeight },
    };
  });
  console.log("mobile layout:", JSON.stringify(layout));
  await page.screenshot({ path: shot("chat-mobile") });

  /* ----------------------------------------------------------------- admin */
  await page.setViewport({ width: 1440, height: 1000 });
  await page.goto(`${base}/admin`, { waitUntil: "domcontentloaded", timeout: 240000 });
  await page.waitForSelector('input[name="password"]');
  await sleep(600);
  await page.type('input[name="password"]', password);
  await page.click('button[type="submit"]');
  await page.waitForFunction(() => !document.querySelector('input[name="password"]'), {
    timeout: 180000,
    polling: 500,
  });
  await page.waitForSelector('a[href="/admin/conversations"]');
  await page.screenshot({ path: shot("admin-dashboard-chat") });

  await page.click('a[href="/admin/conversations"]');
  await page.waitForFunction(() => location.pathname === "/admin/conversations", {
    timeout: 180000,
    polling: 500,
  });
  await page.waitForFunction(
    () => document.body.textContent?.includes("What services does Abumilo offer?"),
    { timeout: 60000 },
  );
  console.log("admin list shows the chat: true");
  await page.screenshot({ path: shot("admin-conversations") });

  // Open the newest conversation for this thread.
  await page.evaluate(() => {
    const open = Array.from(document.querySelectorAll('a[href^="/admin/conversations/"]'));
    if (!open.length) throw new Error("No transcript links");
    open[0].click();
  });
  await page.waitForFunction(
    () =>
      location.pathname.startsWith("/admin/conversations/") &&
      document.body.textContent?.includes("Conversation."),
    { timeout: 180000, polling: 500 },
  );
  await page.waitForFunction(
    () => document.body.textContent?.includes("How much does a website cost?"),
    { timeout: 60000 },
  );
  const adminText = await page.evaluate(() => document.body.textContent ?? "");
  console.log(
    "transcript page: visitor + assistant + handoff flag present:",
    adminText.includes("Visitor"),
    adminText.includes("AI assistant"),
    adminText.includes("Handed off"),
  );
  await page.screenshot({ path: shot("admin-conversation-detail") });

  const conversationPath = new URL(page.url()).pathname;

  // Delete this conversation through the admin (confirm dialog accepted).
  page.once("dialog", (dialog) => dialog.accept());
  await page.evaluate(() => {
    const button = Array.from(document.querySelectorAll("button")).find((candidate) =>
      (candidate.textContent ?? "").toLowerCase().includes("delete conversation"),
    );
    if (!button) throw new Error("Delete button not found");
    button.click();
  });
  await page.waitForFunction(
    () => location.pathname === "/admin/conversations" && location.search.includes("deleted="),
    { timeout: 180000, polling: 500 },
  );
  const remaining = await page.evaluate(
    (path) => Boolean(document.querySelector(`a[href="${path}"]`)),
    conversationPath,
  );
  console.log("deleted from admin, link gone:", !remaining);

  console.log("console errors:", consoleErrors.length ? consoleErrors : "none");
} finally {
  await browser.close();
}
