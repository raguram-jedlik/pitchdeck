/**
 * Audit the data room's fitted sections.
 *
 * Reports, for each section: the viewport height it is fitted to, the
 * natural height of its content, and how much of the screen is left
 * empty. Also reports the computed colour of every `.eyebrow` that carries
 * a Tailwind colour utility, so a cascade conflict between the custom
 * class and the utility is visible.
 */
const puppeteer = require("puppeteer-core");

(async () => {
  const url = process.argv[2] || "http://localhost:3111/detail";
  const width = Number(process.argv[3] || 1440);
  const height = Number(process.argv[4] || 900);

  const browser = await puppeteer.launch({
    executablePath:
      process.env.CHROME_PATH ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--disable-dev-shm-usage"],
    defaultViewport: { width, height },
  });
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 3000));

  const out = await page.evaluate(() => {
    const sections = [...document.querySelectorAll(".deck-shell > section")].map(
      (s) => {
        const r = s.getBoundingClientRect();
        const inner = s.querySelector(".snap-fit-inner");
        const contentH = inner ? inner.scrollHeight : 0;
        return {
          id: s.id || (s.querySelector("h1,h2")?.innerText || "").slice(0, 34),
          screen: Math.round(r.height),
          content: Math.round(contentH),
          empty: Math.round(r.height - contentH),
          scale: s.style.getPropertyValue("--snap-fit-scale") || "1",
        };
      }
    );

    const eyebrows = [...document.querySelectorAll(".eyebrow")]
      .filter((e) => /text-(paper|ink|red|white)\//.test(e.className))
      .map((e) => ({
        cls: e.className,
        computed: getComputedStyle(e).color,
        text: (e.textContent || "").trim().slice(0, 28),
      }));

    return { sections, eyebrows };
  });

  console.log("SECTIONS");
  for (const s of out.sections) {
    console.log(
      `  ${String(s.id).padEnd(36)} screen=${String(s.screen).padStart(4)} content=${String(
        s.content
      ).padStart(4)} empty=${String(s.empty).padStart(4)} scale=${s.scale}`
    );
  }
  console.log("EYEBROWS with a colour utility");
  for (const e of out.eyebrows) {
    console.log(`  computed=${e.computed.padEnd(20)} "${e.text}"  [${e.cls}]`);
  }
  await browser.close();
})();
