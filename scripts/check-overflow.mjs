// Detects horizontal overflow at mobile/tablet widths using headless Edge.
// Usage: node scripts/check-overflow.mjs
import puppeteer from "puppeteer-core";

const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

const pages = [
  "/",
  "/knowledge-center",
  "/knowledge-center/fraud-awareness",
  "/knowledge-center/fraud-awareness/how-to-recognize-an-online-investment-scam",
  "/safety-center",
  "/safety-center/assessment",
  "/safety-center/quiz",
  "/safety-center/verification-checklist",
  "/research/share-your-experience",
  "/official-resources",
  "/faq",
  "/about/transparency",
  "/contact",
  "/privacy-policy",
];

const viewports = [
  { name: "Small phone (320px)", width: 320, height: 568 },
  { name: "iPhone SE (375px)", width: 375, height: 667 },
  { name: "Galaxy (360px)", width: 360, height: 740 },
  { name: "Tablet (768px)", width: 768, height: 1024 },
  { name: "iPad landscape (1024px)", width: 1024, height: 768 },
  { name: "Small laptop (1100px)", width: 1100, height: 800 },
  { name: "Laptop (1280px)", width: 1280, height: 800 },
  { name: "Laptop (1366px)", width: 1366, height: 768 },
  { name: "Desktop (1440px)", width: 1440, height: 900 },
  { name: "Wide (1536px)", width: 1536, height: 900 },
  { name: "Wide (1920px)", width: 1920, height: 1080 },
];

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

let problems = 0;

for (const viewport of viewports) {
  for (const path of pages) {
    const page = await browser.newPage();
    await page.setViewport({ width: viewport.width, height: viewport.height });
    await page.goto(`${BASE}${path}`, {
      waitUntil: "domcontentloaded",
      timeout: 45000,
    });
    await new Promise((resolve) => setTimeout(resolve, 1200));
    const result = await page.evaluate(() => {
      const doc = document.documentElement;
      const overflowBy = doc.scrollWidth - doc.clientWidth;
      const offenders = [];
      if (overflowBy > 1) {
        const limit = window.innerWidth;
        document.querySelectorAll("*").forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.right > limit + 1 && rect.width > 0) {
            const cls =
              typeof el.className === "string"
                ? el.className.split(" ").slice(0, 4).join(".")
                : "";
            offenders.push({
              tag: el.tagName.toLowerCase(),
              cls,
              right: Math.round(rect.right),
              width: Math.round(rect.width),
              text: (el.textContent ?? "").trim().slice(0, 40),
            });
          }
        });
      }
      return { overflowBy, offenders: offenders.slice(0, 8) };
    });
    if (result.overflowBy > 1) {
      problems++;
      console.log(
        `\n✗ ${viewport.name} ${path} — overflow ${result.overflowBy}px`
      );
      for (const o of result.offenders) {
        console.log(
          `    <${o.tag}> .${o.cls} right=${o.right}px w=${o.width}px "${o.text}"`
        );
      }
    }
    await page.close();
  }
}

await browser.close();
console.log(
  problems === 0
    ? "\n✓ No horizontal overflow found on any tested page/viewport."
    : `\n${problems} overflow(s) found.`
);
