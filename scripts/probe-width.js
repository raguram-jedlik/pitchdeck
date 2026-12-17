/**
 * Probe why a section's content is wider than the viewport.
 *
 * Reports the width of each ancestor chain element from the section down
 * to a given selector, so a child that is forcing the whole column wider
 * than the screen can be found.
 */
const puppeteer = require("puppeteer-core");

(async () => {
  const url = process.argv[2] || "http://localhost:3111/";
  const selector = process.argv[3] || "section";
  const width = Number(process.argv[4] || 390);
  const height = Number(process.argv[5] || 844);

  const browser = await puppeteer.launch({
    executablePath:
      process.env.CHROME_PATH ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--disable-dev-shm-usage"],
    defaultViewport: { width, height },
  });
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 2500));

  const out = await page.evaluate((sel) => {
    const target = document.querySelector(sel);
    if (!target) return { found: false };
    const chain = [];
    let el = target;
    while (el && el !== document.documentElement) {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      chain.push({
        tag: el.tagName,
        cls: (el.className || "").toString().slice(0, 70),
        w: Math.round(r.width),
        left: Math.round(r.left),
        scrollW: el.scrollWidth,
        display: cs.display,
        maxW: cs.maxWidth,
        width: cs.width,
        minW: cs.minWidth,
      });
      el = el.parentElement;
    }
    return {
      found: true,
      viewport: window.innerWidth,
      docScrollW: document.documentElement.scrollWidth,
      chain,
    };
  }, selector);

  console.log(
    `viewport=${out.viewport} docScrollW=${out.docScrollW} found=${out.found}`
  );
  for (const c of out.chain || []) {
    console.log(
      `  ${c.tag.padEnd(7)} w=${String(c.w).padStart(5)} left=${String(
        c.left
      ).padStart(4)} scrollW=${String(c.scrollW).padStart(5)} ${c.display.padEnd(
        6
      )} maxW=${c.maxW.padEnd(8)} width=${c.width.padEnd(10)} [${c.cls}]`
    );
  }
  await browser.close();
})();
