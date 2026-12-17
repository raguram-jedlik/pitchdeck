/**
 * Overflow + console-error check for the deck.
 *
 *   node scripts/check-overflow.js <url> [width] [height]
 *
 * Reports any element whose box runs past the viewport's right edge, plus
 * any console/page error raised while the page loads.
 */
const puppeteer = require("puppeteer-core");

const [, , url, wArg, hArg] = process.argv;
const width = Number(wArg || 390);
const height = Number(hArg || 844);

(async () => {
  const browser = await puppeteer.launch({
    executablePath:
      process.env.CHROME_PATH ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--disable-dev-shm-usage", "--hide-scrollbars"],
    defaultViewport: { width, height, deviceScaleFactor: 1 },
  });
  const page = await browser.newPage();

  const errors = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error" && !/Failed to load resource/.test(m.text())) {
      errors.push(`console: ${m.text()}`);
    }
  });

  await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 4000));

  const report = await page.evaluate(() => {
    const vw = window.innerWidth;
    const out = [];
    document.querySelectorAll("body *").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      const style = getComputedStyle(el);
      if (style.position === "fixed") return;
      if (r.right > vw + 1 || r.left < -1) {
        out.push({
          tag: el.tagName,
          cls: (el.className || "").toString().slice(0, 90),
          left: Math.round(r.left),
          right: Math.round(r.right),
        });
      }
    });
    return {
      vw,
      docScrollWidth: document.documentElement.scrollWidth,
      bodyScrollWidth: document.body.scrollWidth,
      offenders: out.slice(0, 25),
      offenderCount: out.length,
    };
  });

  console.log(JSON.stringify(report, null, 2));
  if (errors.length) {
    console.log("ERRORS:");
    errors.forEach((e) => console.log("  " + e));
  } else {
    console.log("ERRORS: none");
  }

  await browser.close();
})();
