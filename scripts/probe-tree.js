/**
 * Print the height tree of one section of the brief deck.
 *
 *   CHROME_PATH=... node scripts/probe-tree.js <url> <sectionIndex> [width] [height]
 *
 * Lists every element in the section with its rendered height, biggest
 * first, so a section that is too tall for one screen can be trimmed
 * against real numbers.
 */
const puppeteer = require("puppeteer-core");
const fs = require("fs");

(async () => {
  const url = process.argv[2] || "http://localhost:3000";
  const index = parseInt(process.argv[3] || "0", 10);
  const width = parseInt(process.argv[4] || "1440", 10);
  const height = parseInt(process.argv[5] || "900", 10);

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

  const out = await page.evaluate((i) => {
    const sections = Array.from(document.querySelectorAll(".deck-shell > section"));
    const sec = sections[i];
    if (!sec) return { error: "no section" };
    const rows = [];
    sec.querySelectorAll("*").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.height < 3 || r.width < 3) return;
      const cs = getComputedStyle(el);
      if (cs.position === "absolute" || cs.position === "fixed") return;
      rows.push({
        tag: el.tagName,
        cls: (el.className || "").toString().slice(0, 58),
        h: Math.round(r.height),
        w: Math.round(r.width),
        mt: cs.marginTop,
        mb: cs.marginBottom,
        pt: cs.paddingTop,
        text: (el.textContent || "").trim().slice(0, 34),
      });
    });
    const inner = sec.querySelector(".snap-fit-inner");
    const frame = sec.querySelector(".snap-fit-frame");
    return {
      section: i,
      title: (sec.querySelector("h1,h2,h3")?.innerText || "").trim().slice(0, 44),
      available: frame ? frame.clientHeight : 0,
      natural: inner ? inner.scrollHeight : 0,
      rows: rows.sort((a, b) => b.h - a.h).slice(0, 30),
    };
  }, index);

  console.log(JSON.stringify(out, null, 1));
  await browser.close();
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
