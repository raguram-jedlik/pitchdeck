// Diagnostic: report computed styles for the hero's animated elements.
// Usage: CHROME_PATH=... node scripts/diag-hero.js <url>
const puppeteer = require("puppeteer-core");
const path = require("path");
const fs = require("fs");

(async () => {
  const url = process.argv[2] || "http://localhost:3111";
  const launchOpts = {
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
  };
  const chromePath = process.env.CHROME_PATH;
  if (fs.existsSync(chromePath)) launchOpts.executablePath = chromePath;

  const browser = await puppeteer.launch(launchOpts);
  const page = await browser.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(String(e.message).slice(0, 300)));
  page.on("console", (m) => {
    if (m.type() === "error") errs.push("console: " + m.text().slice(0, 300));
  });
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 6000));

  const info = await page.evaluate(() => {
    const sec = document.querySelector("section#title") || document.querySelector("main section");
    const h1 = document.querySelector("h1");
    const grab = (el) => {
      if (!el) return null;
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return {
        tag: el.tagName,
        cls: (el.className || "").toString().slice(0, 120),
        opacity: s.opacity,
        visibility: s.visibility,
        display: s.display,
        transform: s.transform,
        color: s.color,
        rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
        text: (el.innerText || "").trim().replace(/\s+/g, " ").slice(0, 120),
      };
    };
    return {
      reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      sectionClasses: sec ? sec.className : null,
      sectionStyle: grab(sec),
      h1: grab(h1),
      h1Parent: grab(h1 ? h1.parentElement : null),
      h1ParentChildren: h1
        ? Array.from(h1.parentElement.children).map((c) => ({
            tag: c.tagName,
            cls: (c.className || "").toString().slice(0, 100),
            opacity: getComputedStyle(c).opacity,
            text: (c.innerText || "").trim().replace(/\s+/g, " ").slice(0, 90),
          }))
        : [],
      scrollY: window.scrollY,
      bodyTextStart: (document.body.innerText || "").slice(0, 400),
    };
  });

  console.log(JSON.stringify(info, null, 2));
  console.log("ERRORS=" + JSON.stringify(errs, null, 2));
  await browser.close();
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
