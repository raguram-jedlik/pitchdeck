// Compress a photo with headless Chrome and write it as a JPEG.
//
// Usage: CHROME_PATH=... node scripts/compress-image.js <src> <dest> [maxEdge] [quality]
//
// The deck's build photos go into a scrolling marquee, so every one of them
// is fetched by every visitor. Phone shots come in at 4MB and several of
// them; re-encoding them at a sensible size keeps the page light without
// any visible loss — the cards are at most ~600px wide on screen.
const puppeteer = require("puppeteer-core");
const fs = require("fs");
const path = require("path");

(async () => {
  const src = process.argv[2];
  const dest = process.argv[3];
  const maxEdge = parseInt(process.argv[4] || "1400", 10);
  const quality = parseFloat(process.argv[5] || "0.8");

  const launchOpts = {
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
  };
  const chromePath = process.env.CHROME_PATH;
  if (chromePath && fs.existsSync(chromePath)) launchOpts.executablePath = chromePath;

  const browser = await puppeteer.launch(launchOpts);
  const page = await browser.newPage();

  const dataUrl =
    "data:image/jpeg;base64," + fs.readFileSync(src).toString("base64");

  const out = await page.evaluate(
    async (url, max, q) => {
      const img = new Image();
      img.src = url;
      await img.decode();
      const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.round(img.naturalWidth * scale);
      const h = Math.round(img.naturalHeight * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      return {
        data: canvas.toDataURL("image/jpeg", q),
        width: w,
        height: h,
        source: img.naturalWidth + "x" + img.naturalHeight,
      };
    },
    dataUrl,
    maxEdge,
    quality
  );

  const base64 = out.data.split(",")[1];
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, Buffer.from(base64, "base64"));
  await browser.close();

  const before = fs.statSync(src).size;
  const after = fs.statSync(dest).size;
  console.log(
    `${path.basename(dest)}: ${out.source} -> ${out.width}x${out.height}, ` +
      `${(before / 1024 / 1024).toFixed(2)}MB -> ${(after / 1024).toFixed(0)}KB`
  );
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
