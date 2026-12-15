const puppeteer = require("puppeteer-core");
const fs = require("fs");
(async () => {
  const launchOpts = { headless: "new", args: ["--no-sandbox","--disable-setuid-sandbox","--disable-dev-shm-usage","--disable-gpu"] };
  const chromePath = process.env.CHROME_PATH;
  if (chromePath && fs.existsSync(chromePath)) launchOpts.executablePath = chromePath;
  const browser = await puppeteer.launch(launchOpts);
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
  await page.goto(process.argv[2], { waitUntil: "networkidle0", timeout: 90000 });
  await new Promise((r) => setTimeout(r, 2500));
  const out = await page.evaluate(() => {
    const v = document.querySelector("video");
    const r = v.getBoundingClientRect();
    const cs = getComputedStyle(v);
    return {
      intrinsic: v.videoWidth + "x" + v.videoHeight,
      intrinsicAspect: (v.videoWidth / v.videoHeight).toFixed(4),
      box: Math.round(r.width) + "x" + Math.round(r.height),
      boxAspect: (r.width / r.height).toFixed(4),
      objectFit: cs.objectFit,
      left: Math.round(r.left), right: Math.round(r.right),
      cropped: Math.abs(r.width / r.height - v.videoWidth / v.videoHeight) > 0.01,
      readyState: v.readyState,
    };
  });
  console.log(JSON.stringify(out, null, 1));
  await browser.close();
})().catch((e) => { console.error("FAILED:", e.message); process.exit(1); });
