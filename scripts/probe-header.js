/**
 * Probe the brief deck's header/section geometry.
 *
 *   CHROME_PATH=... node scripts/probe-header.js <url> [width] [height]
 *
 * Prints where the fixed header's logo sits and where the first section's
 * eyebrow starts, so an overlap between the two is a number, not a hunch.
 */
const puppeteer = require("puppeteer-core");
const fs = require("fs");

(async () => {
  const url = process.argv[2] || "http://localhost:3000";
  const width = parseInt(process.argv[3] || "1440", 10);
  const height = parseInt(process.argv[4] || "900", 10);

  const launchOpts = {
    headless: "new",
    args: ["--disable-dev-shm-usage", "--disable-gpu", "--hide-scrollbars"],
  };
  const chromePath = process.env.CHROME_PATH;
  if (chromePath && fs.existsSync(chromePath)) launchOpts.executablePath = chromePath;

  const browser = await puppeteer.launch(launchOpts);
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 2500));

  const out = await page.evaluate(() => {
    const header = document.querySelector(".deck-header");
    const logo = header ? header.querySelector("img") : null;
    const sections = Array.from(document.querySelectorAll(".deck-shell > section"));
    // A section a little way down, so the logo is showing.
    const sec = sections[4] || sections[0];
    const eyebrow = sec ? sec.querySelector(".eyebrow") : null;
    const box = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        x: Math.round(r.left),
        y: Math.round(r.top),
        w: Math.round(r.width),
        h: Math.round(r.height),
        bottom: Math.round(r.bottom),
        right: Math.round(r.right),
      };
    };
    const cs = (el) => (el ? getComputedStyle(el) : null);
    return {
      headerBox: box(header),
      headerPadding: cs(header)
        ? `${cs(header).paddingLeft} / ${cs(header).paddingRight}`
        : null,
      logoBox: box(logo),
      sectionBox: box(sec),
      sectionPaddingTop: sec ? cs(sec).paddingTop : null,
      sectionPaddingBottom: sec ? cs(sec).paddingBottom : null,
      eyebrowBox: box(eyebrow),
      eyebrowText: eyebrow ? eyebrow.textContent.trim().slice(0, 40) : null,
      logoVisible: logo ? getComputedStyle(logo.closest("a")).opacity : null,
      innerOrigin: (() => {
        const inner = sec && sec.querySelector(".snap-fit-inner");
        return inner ? cs(inner).transformOrigin : null;
      })(),
    };
  });

  console.log(JSON.stringify(out, null, 1));
  await browser.close();
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
