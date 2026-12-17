/**
 * Measure the advance width of every character the business-model wheel
 * can draw, in the deck's actual display face.
 *
 * The family name is read off the page (next/font generates a hashed
 * family, not "Space Grotesk"), so the measurement is of the face that
 * actually renders in the SVG rather than of whatever the browser falls
 * back to.
 *
 *   node scripts/measure-glyphs.js [url]
 */
const puppeteer = require("puppeteer-core");

(async () => {
  const url = process.argv[2] || "http://localhost:3111/detail";
  const browser = await puppeteer.launch({
    executablePath:
      process.env.CHROME_PATH ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--disable-dev-shm-usage"],
    defaultViewport: { width: 1440, height: 900 },
  });
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 1500));

  const out = await page.evaluate(() => {
    // The family the wheel's SVG text actually uses.
    const probe = document.createElement("span");
    probe.className = "font-display";
    probe.style.fontWeight = "700";
    probe.style.position = "absolute";
    probe.style.visibility = "hidden";
    document.body.appendChild(probe);
    const family = getComputedStyle(probe).fontFamily;
    probe.remove();

    const SIZE = 12;
    const ctx = document.createElement("canvas").getContext("2d");
    ctx.font = `700 ${SIZE}px ${family}`;

    const chars =
      " ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz&.,-'()/";
    const table = {};
    for (const c of chars) {
      table[c] = +(ctx.measureText(c).width / SIZE).toFixed(4);
    }

    const tableWidth = (word) => {
      let w = 0;
      for (const c of word) w += table[c] ?? 0.55;
      return +(w * SIZE).toFixed(2);
    };
    const real = (word) => +ctx.measureText(word).width.toFixed(2);

    const words = [
      "activities",
      "proposition",
      "relationships",
      "relations",
      "resources",
      "partners",
      "segments",
      "structure",
      "sources",
      "channels",
      "Customer",
      "Value",
      "Key",
      "Revenue",
      "Cost",
      "Channels",
      "Key activities",
      "Customer relationships",
    ];
    const verification = {};
    for (const w of words) {
      verification[w] = { table: tableWidth(w), real: real(w) };
    }

    // Also read the rendered width of a real SVG label on the page, so the
    // table can be checked against what the browser actually painted.
    const svgLabels = [...document.querySelectorAll("svg text")]
      .filter((t) => (t.getAttribute("font-size") || "") === "12")
      .map((t) => ({
        text: t.textContent,
        painted: +(t.getComputedTextLength ? t.getComputedTextLength() : 0).toFixed(2),
      }))
      .filter((t) => t.painted > 0)
      .slice(0, 20);

    return { family, table, verification, svgLabels };
  });

  console.log("FAMILY:", out.family);
  console.log("");
  console.log(JSON.stringify(out.table));
  console.log("");
  let worst = 0;
  for (const [w, v] of Object.entries(out.verification)) {
    const diff = v.table - v.real;
    worst = Math.max(worst, Math.abs(diff));
    console.log(
      `  ${Math.abs(diff) < 0.6 ? "ok " : "OFF"} ${w.padEnd(24)} table=${String(
        v.table
      ).padStart(6)} real=${String(v.real).padStart(6)} diff=${diff.toFixed(2)}`
    );
  }
  console.log("worst diff:", worst.toFixed(2));
  console.log("");
  console.log("SVG painted labels:");
  for (const l of out.svgLabels) {
    console.log(`  "${l.text}" painted=${l.painted}`);
  }
  await browser.close();
})();
