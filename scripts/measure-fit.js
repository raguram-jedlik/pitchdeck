/**
 * Diagnostic: per-section fit budget — how much content each section has
 * against the one-screen budget it has to fit into.
 *
 *   CHROME_PATH=... node scripts/measure-fit.js <url> [width] [height]
 *
 * A section whose content fits inside its frame is painted at full size
 * (scale 1). A section that overflows is scaled down, and every piece of
 * type in it shrinks with it — which is how one section's headline ends up
 * smaller than the next. This prints the overflow so the fix is a number,
 * not a guess.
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
    const sections = Array.from(
      document.querySelectorAll(".deck-shell > section, main > section")
    );
    return sections.map((s, i) => {
      const frame = s.querySelector(":scope > .snap-fit-frame");
      const inner = s.querySelector(":scope > .snap-fit-frame > .snap-fit-inner");
      const title = (s.querySelector("h1,h2,h3")?.innerText || "").trim().slice(0, 44);
      const available = frame ? frame.clientHeight : 0;
      const natural = inner ? inner.scrollHeight : 0;
      // The direct children of the inner, tallest first — what to trim.
      const kids = inner
        ? Array.from(inner.children).map((c) => ({
            tag: c.tagName,
            cls: (c.className || "").toString().slice(0, 50),
            h: Math.round(c.getBoundingClientRect().height),
          }))
        : [];
      const h2 = s.querySelector("h2");
      return {
        i,
        title,
        available,
        natural,
        over: natural - available,
        dense: s.classList.contains("snap-fit-dense"),
        headline: h2 ? getComputedStyle(h2).fontSize : null,
        kids: kids.sort((a, b) => b.h - a.h).slice(0, 6),
      };
    });
  });

  console.log(JSON.stringify(out, null, 1));
  await browser.close();
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
