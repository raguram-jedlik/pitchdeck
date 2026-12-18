/**
 * Per-section screenshots of a deck route, for visual review.
 *
 *   node scripts/shots.js <url> <prefix> [width] [height]
 *
 * Writes `.shots/<prefix>-full.png` plus one `.shots/<prefix>-NN.png` per
 * section into the gitignored `.shots/` folder.
 *
 * Chrome is launched with the system binary and without `--no-sandbox`:
 * macOS Chrome runs fine as a child of the shell, and the sandbox flag is
 * not needed here.
 */
const puppeteer = require("puppeteer-core");
const path = require("path");
const fs = require("fs");

(async () => {
  const url = process.argv[2] || "http://localhost:3111/";
  const prefix = process.argv[3] || "shot";
  const width = parseInt(process.argv[4] || "1440", 10);
  const height = parseInt(process.argv[5] || "900", 10);
  const outDir = path.resolve(__dirname, "..", ".shots");
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath:
      process.env.CHROME_PATH ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--disable-dev-shm-usage", "--hide-scrollbars"],
    defaultViewport: { width, height, deviceScaleFactor: 1 },
  });
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 2500));

  const full = path.join(outDir, `${prefix}-full.png`);
  await page.screenshot({ path: full, fullPage: true });
  console.log("FULL=" + full);

  const sections = await page.evaluate(() => {
    const nodes = Array.from(
      document.querySelectorAll(".deck-shell > section, main > section, section[id]")
    );
    return nodes.map((n, i) => ({
      i,
      title: (n.querySelector("h1,h2,h3")?.innerText || "").trim().slice(0, 60),
      top: n.getBoundingClientRect().top + window.scrollY,
      h: n.getBoundingClientRect().height,
    }));
  });

  for (const s of sections) {
    if (s.h < 40) continue;
    await page.evaluate((t) => window.scrollTo(0, t), s.top);
    /*
     * Wait for the reveal transition to finish, then re-read the
     * section's position and scroll again. The sections animate in with
     * a translateY, so a section that has not settled yet is measured
     * at the wrong offset and the screenshot catches it mid-slide, with
     * a strip of the page behind it at one edge.
     */
    await new Promise((r) => setTimeout(r, 1200));
    const settled = await page.evaluate((i) => {
      const node = document.querySelectorAll(".deck-shell > section, main > section")[i];
      if (!node) return null;
      const top = node.getBoundingClientRect().top + window.scrollY;
      window.scrollTo(0, top);
      return top;
    }, s.i);
    if (settled === null) continue;
    await new Promise((r) => setTimeout(r, 500));
    const file = path.join(
      outDir,
      `${prefix}-${String(s.i).padStart(2, "0")}.png`
    );
    await page.screenshot({ path: file });
    console.log("SEC=" + file + " | " + s.title);
  }

  await browser.close();
})();
