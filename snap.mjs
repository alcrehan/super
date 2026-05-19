import { chromium } from "/opt/node22/lib/node_modules/playwright/index.mjs";

const url = process.argv[2] || "http://localhost:3000/";
const out = process.argv[3] || "/tmp/hero.png";
const width = Number(process.argv[4] || 1440);
const height = Number(process.argv[5] || 900);
const wait = Number(process.argv[6] || 4500);

const browser = await chromium.launch({
  executablePath: "/opt/pw-browsers/chromium-1194/chrome-linux/chrome",
});
const page = await browser.newPage({ viewport: { width, height } });
page.on("console", (msg) => {
  const t = msg.type();
  if (t === "error" || t === "warning") console.log(`[${t}]`, msg.text());
});
page.on("pageerror", (err) => console.log("[pageerror]", err.message));
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(wait);
await page.screenshot({ path: out, fullPage: false });
await browser.close();
console.log("Saved", out);
