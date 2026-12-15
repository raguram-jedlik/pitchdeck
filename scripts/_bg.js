const puppeteer = require("puppeteer-core");
const fs = require("fs");
(async () => {
  const launchOpts = { headless: "new", args: ["--no-sandbox","--disable-setuid-sandbox","--disable-dev-shm-usage","--disable-gpu"] };
  const chromePath = process.env.CHROME_PATH;
  if (chromePath && fs.existsSync(chromePath)) launchOpts.executablePath = chromePath;
  const browser = await puppeteer.launch(launchOpts);
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
  for (const url of [process.argv[2], process.argv[3]]) {
    await page.goto(url, { waitUntil: "networkidle0", timeout: 90000 });
    await new Promise((r) => setTimeout(r, 2000));
    const out = await page.evaluate(() => {
      const main = document.querySelector("main");
      const cs = getComputedStyle(main, "::before");
      const mainCs = getComputedStyle(main);
      return {
        url: location.pathname,
        mainClass: main.className,
        beforePos: cs.position, beforeZ: cs.zIndex, beforeBg: cs.backgroundImage.slice(0, 60),
        beforeSize: cs.backgroundSize, beforePos2: cs.backgroundPosition,
        mainIsolation: mainCs.isolation, mainZ: mainCs.zIndex, mainPos: mainCs.position,
      };
    });
    console.log(JSON.stringify(out, null, 1));
  }
  await browser.close();
})().catch((e) => { console.error("FAILED:", e.message); process.exit(1); });
