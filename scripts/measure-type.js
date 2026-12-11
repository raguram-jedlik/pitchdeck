// Diagnostic: per-section fit scale + the rendered size of the type in it.
// Usage: CHROME_PATH=... node scripts/measure-type.js <url> [width] [height]
const puppeteer = require("puppeteer-core");
const path = require("path");
const fs = require("fs");

(async () => {
  const url = process.argv[2] || "http://localhost:3001";
  const width = parseInt(process.argv[3] || "1920", 10);
  const height = parseInt(process.argv[4] || "1080", 10);

  const launchOpts = {
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
  };
  const chromePath = process.env.CHROME_PATH;
  if (chromePath && fs.existsSync(chromePath)) launchOpts.executablePath = chromePath;

  const browser = await puppeteer.launch(launchOpts);
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 2500));

  const out = await page.evaluate(() => {
    const sections = Array.from(
      document.querySelectorAll(".deck-shell > section, main > section")
    );
    return sections.map((s, i) => {
      const inner = s.querySelector(".snap-fit-inner");
      const scale = inner
        ? parseFloat(getComputedStyle(inner).scale || "1")
        : 1;
      const title = (s.querySelector("h1,h2,h3")?.innerText || "").trim().slice(0, 44);
      // Distinct rendered sizes of the visible text, smallest first.
      const sizes = new Set();
      s.querySelectorAll("p,span,li,div,a,h1,h2,h3,h4,td,th").forEach((el) => {
        if (!el.textContent || !el.textContent.trim()) return;
        if (el.querySelector("p,span,li,div,h1,h2,h3,h4")) return;
        const r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) return;
        const fs = parseFloat(getComputedStyle(el).fontSize);
        if (fs) sizes.add(Math.round(fs * scale * 10) / 10);
      });
      return {
        i,
        title,
        scale: Math.round(scale * 1000) / 1000,
        sectionH: s.getBoundingClientRect().height,
        viewportH: window.innerHeight,
        contentH: inner ? inner.scrollHeight : 0,
        sizes: Array.from(sizes).sort((a, b) => a - b),
      };
    });
  });

  console.log(JSON.stringify(out, null, 1));
  await browser.close();
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
