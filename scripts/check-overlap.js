/**
 * Overlap check for the brief deck.
 *
 *   CHROME_PATH=... node scripts/check-overlap.js <url> [width] [height]
 *
 * The deck's header is fixed, so it floats over the top of every section.
 * This walks the deck one section at a time and reports any pair of
 * painted boxes that intersect — a logo sitting on a section's eyebrow, a
 * headline running into a thumbnail — because that is the kind of fault
 * a screenshot of the whole page hides.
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

  const out = await page.evaluate(async () => {
    const sections = Array.from(document.querySelectorAll(".deck-shell > section"));
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const findings = [];

    for (let i = 0; i < sections.length; i++) {
      const sec = sections[i];
      const top = sec.getBoundingClientRect().top + window.scrollY;
      window.scrollTo(0, top);
      await sleep(120);

      const logo = document.querySelector(".deck-header img");
      const logoBox = logo ? logo.getBoundingClientRect() : null;

      // The boxes that matter: the section's own visible content.
      const items = [];
      sec.querySelectorAll(
        "h1,h2,h3,p,span,li,img,figure,a,div"
      ).forEach((el) => {
        if (el.querySelector("h1,h2,h3,p,span,li,img,figure,a")) return;
        const t = (el.textContent || "").trim();
        const isImage = el.tagName === "IMG" || el.tagName === "FIGURE";
        if (!t && !isImage) return;
        const r = el.getBoundingClientRect();
        if (r.width < 4 || r.height < 4) return;
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        const cs = getComputedStyle(el);
        if (cs.position === "fixed") return;
        items.push({
          rect: r,
          kind: isImage ? "image" : "text",
          label: (t || el.getAttribute("alt") || el.tagName).slice(0, 40),
        });
      });

      const hit = (a, b) =>
        a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

      // The header logo against the section's text.
      if (logoBox && logoBox.width > 0) {
        for (const it of items) {
          if (it.kind !== "text") continue;
          if (hit(logoBox, it.rect)) {
            findings.push({
              section: i,
              kind: "logo-vs-text",
              a: "header logo",
              b: it.label,
              box: [
                Math.round(logoBox.left),
                Math.round(logoBox.top),
                Math.round(logoBox.right),
                Math.round(logoBox.bottom),
              ],
            });
          }
        }
      }

      // Text over a picture.
      for (let x = 0; x < items.length; x++) {
        for (let y = x + 1; y < items.length; y++) {
          const a = items[x];
          const b = items[y];
          if (a.kind === b.kind) continue;
          const text = a.kind === "text" ? a : b;
          const img = a.kind === "image" ? a : b;
          // A figure wraps its own image — that is not an overlap.
          if (img.label === text.label) continue;
          if (hit(a.rect, b.rect)) {
            findings.push({
              section: i,
              kind: "text-vs-image",
              a: a.kind + ":" + a.label,
              b: b.kind + ":" + b.label,
              box: [
                Math.round(Math.max(a.rect.left, b.rect.left)),
                Math.round(Math.max(a.rect.top, b.rect.top)),
                Math.round(Math.min(a.rect.right, b.rect.right)),
                Math.round(Math.min(a.rect.bottom, b.rect.bottom)),
              ],
            });
          }
        }
      }
    }

    return findings;
  });

  console.log(JSON.stringify(out, null, 1));
  console.log(`FINDINGS=${out.length}`);
  await browser.close();
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
