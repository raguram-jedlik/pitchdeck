/**
 * Containment checks for the three faults the deck keeps regressing on.
 *
 *   CHROME_PATH=... node scripts/check-containment.js [width] [height]
 *
 * 1. The Section 05 callout pins (01–07) must not touch each other. They
 *    are pinned to four features that sit close together on the source
 *    render, so on a phone they used to land on top of one another.
 * 2. A donut's centre headline must sit inside the ring's hole. The hole
 *    is a circle of known diameter, so this is measurable.
 * 3. The cover's last pill must clear the film. Below `sm` the film flows
 *    under the type instead of sitting behind it, so the two are stacked
 *    in the normal flow and used to touch.
 *
 * Each check reports a number, so a regression is visible as a number
 * rather than as a picture that has to be eyeballed.
 */
const puppeteer = require("puppeteer-core");

const width = Number(process.argv[2] || 375);
const height = Number(process.argv[3] || 667);

const BASE = process.env.DECK_URL || "http://localhost:3000";

(async () => {
  const browser = await puppeteer.launch({
    executablePath:
      process.env.CHROME_PATH ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--disable-dev-shm-usage", "--hide-scrollbars"],
    defaultViewport: { width, height, deviceScaleFactor: 1 },
  });

  let failed = false;

  /* ---------------- 1. the callout pins ---------------------------- */
  {
    const page = await browser.newPage();
    await page.goto(BASE, { waitUntil: "networkidle2" });
    await new Promise((r) => setTimeout(r, 3500));

    const pins = await page.evaluate(() => {
      const figure = Array.from(document.querySelectorAll("figure")).find((f) =>
        /three-quarter view/.test(f.querySelector("img")?.alt || "")
      );
      if (!figure) return null;
      const badges = Array.from(figure.querySelectorAll("span.rounded-full.border-2")).map(
        (el) => {
          const r = el.getBoundingClientRect();
          return {
            t: el.textContent,
            cx: r.left + r.width / 2,
            cy: r.top + r.height / 2,
            w: r.width,
          };
        }
      );
      const pairs = [];
      for (let i = 0; i < badges.length; i++) {
        for (let j = i + 1; j < badges.length; j++) {
          const a = badges[i];
          const b = badges[j];
          const gap =
            Math.hypot(a.cx - b.cx, a.cy - b.cy) - (a.w + b.w) / 2;
          pairs.push({ a: a.t, b: b.t, gap: +gap.toFixed(1) });
        }
      }
      pairs.sort((x, y) => x.gap - y.gap);
      return { count: badges.length, closest: pairs.slice(0, 3) };
    });

    const worst = pins && pins.closest[0] ? pins.closest[0].gap : null;
    const ok = worst !== null && worst > 0;
    if (!ok) failed = true;
    console.log(
      `PINS  ${ok ? "OK  " : "FAIL"} ${pins ? pins.count : 0} pins, closest pair gap ${worst}px`
    );
    if (pins) console.log("      " + JSON.stringify(pins.closest));
    await page.close();
  }

  /* ---------------- 2. the donut centre ---------------------------- */
  {
    const page = await browser.newPage();
    await page.goto(`${BASE}/detail`, { waitUntil: "networkidle2" });
    await new Promise((r) => setTimeout(r, 3500));

    const donuts = await page.evaluate(() =>
      Array.from(document.querySelectorAll(".chart-panel > div")).map((h) => {
        const svg = h.querySelector("svg");
        const track = svg.querySelector("circle");
        const r = +track.getAttribute("r");
        const sw = +track.getAttribute("stroke-width");
        /*
         * The hole is the ring's inner radius, in viewBox units. The
         * artwork is drawn on a fixed viewBox and scaled into the holder,
         * so one viewBox unit is `scale` pixels on screen.
         */
        const hole = r - sw / 2;
        const box = h.getBoundingClientRect();
        const scale = box.width / +svg.getAttribute("viewBox").split(" ")[3];
        const label = h.querySelector("span.text-\\[10px\\]");
        const lr = label.getBoundingClientRect();
        const half = Math.max(lr.width, lr.height) / 2;
        return {
          text: label.textContent,
          clearance: +(hole * scale - half).toFixed(1),
        };
      })
    );

    donuts.forEach((d) => {
      const ok = d.clearance > 0;
      if (!ok) failed = true;
      console.log(
        `DONUT ${ok ? "OK  " : "FAIL"} "${d.text}" clearance ${d.clearance}px inside the hole`
      );
    });
    await page.close();
  }

  /* ---------------- 3. the hero pill vs the film ------------------ */
  {
    const page = await browser.newPage();
    await page.goto(BASE, { waitUntil: "networkidle2" });
    await new Promise((r) => setTimeout(r, 3000));

    const hero = await page.evaluate(() => {
      const pills = Array.from(
        document.querySelectorAll(".hero-copy span.inline-flex")
      );
      const last = pills[pills.length - 1];
      const film = document.querySelector(".hero-film");
      const lr = last.getBoundingClientRect();
      const fr = film.getBoundingClientRect();
      /*
       * From `sm` up the film is absolute and sits BEHIND the type on
       * purpose, so the two are allowed to share the screen there. Only
       * the stacked layout — where the film flows under the lockup — has
       * to keep them apart.
       */
      const stacked = getComputedStyle(film).position !== "absolute";
      return {
        pill: last.textContent,
        stacked,
        gap: +(fr.top - lr.bottom).toFixed(1),
      };
    });

    const ok = !hero.stacked || hero.gap >= 8;
    if (!ok) failed = true;
    console.log(
      `HERO  ${ok ? "OK  " : "FAIL"} "${hero.pill}" clears the film by ${hero.gap}px` +
        (hero.stacked ? " (stacked layout)" : " (film behind the type)")
    );
    await page.close();
  }

  await browser.close();
  console.log(failed ? "RESULT=FAIL" : "RESULT=PASS");
  process.exit(failed ? 1 : 0);
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
