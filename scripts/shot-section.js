/**
 * Screenshot a specific section of a deck.
 *
 *   node scripts/shot-section.js <url> <out.png> <selector> [width] [height]
 *
 * Waits for the deck's entrance animations to settle, scrolls the target
 * section into view, and reports the rendered font sizes of the text inside
 * it so a size change can be verified without eyeballing px.
 */
const puppeteer = require("puppeteer-core");

const [, , url, out, selector, wArg, hArg] = process.argv;
const width = Number(wArg || 1440);
const height = Number(hArg || 900);

(async () => {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH,
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--force-device-scale-factor=1"],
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
  await new Promise((r) => setTimeout(r, 5000));

  const info = await page.evaluate((sel) => {
    // sel may be a CSS selector OR "TEXT:<anchor text>" to scroll to
    if (sel.startsWith("TEXT:")) {
      const needle = sel.slice(5).toLowerCase();
      const nodes = Array.from(
        document.querySelectorAll("h1,h2,h3,p,span,dd,div,section")
      );
      const hit = nodes.find((n) => {
        const t = (n.textContent || "").trim().toLowerCase();
        return t.includes(needle) && n.children.length < 40;
      });
      if (!hit) return { found: false };
      hit.scrollIntoView({ block: "start" });
      window.scrollBy(0, -80);
      return { found: true, tag: hit.tagName, cls: (hit.className || "").toString().slice(0, 80) };
    }
    const el = document.querySelector(sel);
    if (!el) return { found: false };
    el.scrollIntoView({ block: "center" });
    return { found: true, tag: el.tagName, cls: (el.className || "").toString().slice(0, 80) };
  }, selector);

  await new Promise((r) => setTimeout(r, 2500));

  const sizes = await page.evaluate((sel) => {
    let el = null;
    if (sel.startsWith("TEXT:")) {
      const needle = sel.slice(5).toLowerCase();
      const nodes = Array.from(
        document.querySelectorAll("h1,h2,h3,p,span,dd,div,section")
      );
      const hit = nodes.find((n) => {
        const t = (n.textContent || "").trim().toLowerCase();
        return t.includes(needle) && n.children.length < 40;
      });
      // climb to the enclosing <section> so we measure the whole section
      el = hit ? hit.closest("section") || hit.parentElement : null;
    } else {
      el = document.querySelector(sel);
    }
    if (!el) return [];
    const out = [];
    el.querySelectorAll("h1,h2,h3,p,span,dd,dt,li,td,th,label,a,button").forEach((n) => {
      const t = (n.textContent || "").trim();
      if (!t) return;
      const cs = getComputedStyle(n);
      const r = n.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return;
      out.push({
        tag: n.tagName,
        size: cs.fontSize,
        cls: (n.className || "").toString().slice(0, 60),
        text: t.slice(0, 52),
      });
    });
    return out;
  }, selector);

  await page.screenshot({ path: out, fullPage: false });
  console.log("SECTION=" + JSON.stringify(info));
  console.log("SIZES=" + JSON.stringify(sizes, null, 1));
  console.log("ERRORS=" + JSON.stringify(errors));
  console.log("DONE");
  await browser.close();
})();
