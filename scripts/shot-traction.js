
const puppeteer = require("puppeteer-core");
(async () => {
  const CHROME_PATH = process.env.CHROME_PATH;
  const [,, url, out, anchor] = process.argv;
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    args: ["--no-sandbox","--disable-dev-shm-usage","--disable-gpu","--force-device-scale-factor=1"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  const errs = [];
  page.on("pageerror", e => errs.push(String(e)));
  await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
  await new Promise(r => setTimeout(r, 6000));
  const info = await page.evaluate((anchor) => {
    const el = [...document.querySelectorAll("h2")].find(h => h.textContent.includes(anchor));
    if (!el) return { found: false };
    const sec = el.closest("section");
    sec.scrollIntoView({ block: "center" });
    const r = sec.getBoundingClientRect();
    const items = [...sec.querySelectorAll("li")].map(li => {
      const p = li.querySelector("span");
      const st = li.querySelector("span:nth-of-type(2)");
      const d = li.querySelector("p");
      return { party: p && p.textContent.trim(), status: st && st.textContent.trim(),
               desc: d && d.textContent.trim().slice(0,120),
               fs: d && getComputedStyle(d).fontSize };
    });
    return { found: true, rect: { w: Math.round(r.width), h: Math.round(r.height) }, items };
  }, anchor);
  await new Promise(r => setTimeout(r, 1500));
  await page.screenshot({ path: out });
  console.log("SECTION=" + JSON.stringify(info, null, 1));
  console.log("ERRORS=" + JSON.stringify(errs));
  await browser.close();
})();
