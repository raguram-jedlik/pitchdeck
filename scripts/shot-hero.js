// Screenshot the hero after all entrance animations have settled.
// Usage: CHROME_PATH=... node scripts/shot-hero.js <url> <outFile> [width] [height]
const puppeteer = require("puppeteer-core");
const path = require("path");
const fs = require("fs");

(async () => {
  const url = process.argv[2] || "http://localhost:3111";
  const outFile = process.argv[3] || path.resolve(__dirname, "..", ".shots", "hero.png");
  const width = parseInt(process.argv[4] || "1440", 10);
  const height = parseInt(process.argv[5] || "900", 10);

  fs.mkdirSync(path.dirname(outFile), { recursive: true });

  const launchOpts = {
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
  };
  const chromePath = process.env.CHROME_PATH;
  if (fs.existsSync(chromePath)) launchOpts.executablePath = chromePath;

  const browser = await puppeteer.launch(launchOpts);
  const page = await browser.newPage();
  const pageErrors = [];
  page.on("pageerror", (e) => pageErrors.push(String(e.message).slice(0, 200)));
  page.on("console", (m) => {
    if (m.type() === "error") pageErrors.push("console: " + m.text().slice(0, 200));
  });
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });

  // Let every framer-motion entrance animation finish (they run ~0.8s with
  // up to ~0.6s delay). Do NOT mutate styles here: forcing transform:none on
  // every element breaks framer-motion's layout transforms and React throws a
  // client-side exception, which renders the Next.js error page instead.
  await new Promise((r) => setTimeout(r, 6000));

  await page.screenshot({ path: outFile });
  console.log("SHOT=" + outFile);

  // Report the text under the h1 so the copy can be checked without vision.
  const under = await page.evaluate(() => {
    const h1 = document.querySelector("h1");
    if (!h1) return { error: "no h1 found", bodyStart: (document.body.innerText || "").slice(0, 300) };
    const out = [];
    let n = h1.nextElementSibling;
    while (n && out.length < 3) {
      const txt = (n.innerText || "").trim().replace(/\s+/g, " ");
      if (txt) {
        const s = getComputedStyle(n);
        out.push({ tag: n.tagName, text: txt.slice(0, 140), color: s.color, fontSize: s.fontSize });
      }
      n = n.nextElementSibling;
    }
    return out;
  });
  console.log("UNDER_H1=" + JSON.stringify(under, null, 2));

  // Capture any page errors so a client-side exception is visible.
  console.log("PAGEERRORS=" + JSON.stringify(pageErrors));

  await browser.close();
  console.log("DONE");
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
