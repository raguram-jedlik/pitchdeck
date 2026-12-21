/*
 * export-detail-pdf.js — renders the /detail long-form data room to PDF.
 *
 * WHY THIS IS NOT export-pdf.js
 * ----------------------------
 * The brief deck ("/") is a slide deck: every top-level section is one
 * viewport tall, and the PDF is one landscape slide per section. That is
 * what scripts/export-pdf.js does, and it is the wrong tool here.
 *
 * The detail route ("/detail") is a long-form DOCUMENT. Its sections are
 * wrapped in <DeckShell fitToViewport>, which imperatively forces every
 * section to exactly one viewport tall and scales the content down to fit
 * (MIN_SCALE 0.85). That is right for a screen and wrong for a PDF:
 *
 *   - The scale factor is computed from the *live viewport height*, so a
 *     PDF export would silently bake in whatever height the headless
 *     browser happened to have.
 *   - A few sections overflow the fit by 12-20px even at a tall viewport
 *     (validation, specifications, gtm), which would clip the last row.
 *
 * So this script does two things the brief exporter does not:
 *
 *   1. It neutralises the fit machinery (sections return to their natural
 *      flow height) and instead paginates the CONTINUOUS document with
 *      Chromium's native print engine. The print engine breaks pages
 *      between block boxes, so tables and charts are never sliced in
 *      half — the failure mode that a naive "screenshot then slice" approach
 *      always produces.
 *
 *   2. It forces every framer-motion scroll-reveal element to its
 *      resolved end-state, because whileInView animations never fire for
 *      content that is never scrolled into view — those elements would
 *      otherwise be captured at opacity:0 and print as blank.
 *
 * The charts in this deck are SVG (not canvas), so they print as vectors:
 * crisp at any zoom, and the whole file stays small.
 */

const path = require("path");
const fs = require("fs");
const { optimizePdf } = require("./optimize-pdf");

const useCore = process.env.PUPPETEER_CORE === "1";
const puppeteer = useCore ? require("puppeteer-core") : require("puppeteer");

/* Page geometry. US Letter portrait — the format an investor prints. */
const PAGE_FORMAT = process.env.EXPORT_FORMAT || "Letter";
const PAGE_MARGIN = process.env.EXPORT_MARGIN || "14mm";

/**
 * exportDetailDeck — renders "/detail" into a paginated document PDF.
 *
 * Exported as a function (not only a CLI script) so that
 * scripts/export-combined-pdf.js can reuse it to build the single-file
 * version of the whole deck.
 */
async function exportDetailDeck(opts = {}) {
  const url =
    opts.url || process.env.EXPORT_URL || "http://localhost:3111/detail";
  const outName =
    opts.outName || process.env.EXPORT_OUT || "Jedlik-Pitch-Deck-Detailed.pdf";
  const outPath = opts.outPath || path.resolve(__dirname, "..", outName);
  const optimize = opts.optimize !== false;

  const launchOpts = { headless: "new" };
  if (process.env.CHROME_PATH) launchOpts.executablePath = process.env.CHROME_PATH;
  // Chromium's sandbox needs kernel features unavailable in containers and
  // /dev/shm is typically tiny here — disable both so headless rendering works.
  launchOpts.args = [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-dev-shm-usage",
    "--disable-gpu",
  ];

  const browser = await puppeteer.launch(launchOpts);
  const page = await browser.newPage();

  // A wide-ish viewport: the detail deck's tables need horizontal room,
  // and a wider viewport means less horizontal truncation of the
  // min-w-[640px] tables when the page is scaled down to fit Letter width.
  await page.setViewport({
    width: Number(process.env.EXPORT_WIDTH || 1440),
    height: 1000,
    deviceScaleFactor: 1,
  });

  await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });

  // Let fonts, images and the entry animations settle.
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 1500));

  // Scroll the whole document once so every IntersectionObserver /
  // whileInView trigger fires, exactly as it would for a real reader.
  // After this the elements are left in their animated end-state, which
  // the print stylesheet below then pins down.
  await page.evaluate(async () => {
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));
    let last = -1;
    while (true) {
      const h = document.body.scrollHeight;
      window.scrollBy(0, 600);
      await delay(90);
      if (window.scrollY === last || window.scrollY + window.innerHeight >= h) break;
      last = window.scrollY;
    }
    await delay(800);
    window.scrollTo(0, 0);
    await delay(400);
  });

  /*
   * The print stylesheet. Three jobs:
   *
   *  a) Pin every framer-motion element to its resolved end-state.
   *     `transform: none` is applied to everything EXCEPT elements that
   *     use `scale` (the fit machinery) — a blanket transform reset would
   *     fight the `scale` property, which is a separate CSS property and
   *     is not affected by `transform` anyway.
   *
   *  b) Neutralise the fit-to-viewport machinery so the document returns
   *     to its natural continuous height and Chromium can paginate it.
   *
   *  c) Remove the fixed header and the interactive-only elements: the
   *     sticky DetailNav (it would overlap the first lines of every page
   *     it is printed on) and the "Invest in Us" button.
   */
  await page.addStyleTag({
    content: `
      /* (a) freeze animations at their end state */
      *, *::before, *::after {
        animation-play-state: paused !important;
        animation-delay: -9999s !important;
        transition: none !important;
      }
      [style*="opacity"] { opacity: 1 !important; }
      [style*="transform"] { transform: none !important; }
      .section-reveal { opacity: 1 !important; transform: none !important; }

      /* (b) natural flow — no viewport fit, no clipping */
      .deck-shell > section.snap-fit-section,
      .snap-fit-section {
        height: auto !important;
        min-height: 0 !important;
        overflow: visible !important;
      }
      .snap-fit-frame {
        height: auto !important;
        max-height: none !important;
        overflow: visible !important;
      }
      .snap-fit-inner {
        scale: 1 !important;
        transform: none !important;
      }

      /* (c) no sticky chrome over the text, no interactive-only controls */
      header.deck-header,
      .deck-header,
      main.deck-detail > div.fixed,
      main.deck-detail > div[class*="fixed"] {
        display: none !important;
      }
      button {
        display: none !important;
      }

      /* print hygiene */
      html, body {
        background: #ffffff !important;
        overflow: visible !important;
      }
      main.deck-detail {
        overflow: visible !important;
      }
      .deck-photo-bg::before,
      .deck-photo-bg::after {
        display: none !important;
      }
      section {
        break-inside: auto;
      }
      table, tr, img, svg, figure {
        break-inside: avoid;
      }
      h1, h2, h3 {
        break-after: avoid;
      }
      @page {
        margin: ${PAGE_MARGIN};
      }
    `,
  });

  // Remove the "Invest in Us" button (and any other interactive control)
  // from the DOM so nothing interactive survives into the PDF.
  await page.evaluate(() => {
    document
      .querySelectorAll('button, [role="button"], form, input, select, textarea')
      .forEach((el) => el.remove());
  });

  await new Promise((r) => setTimeout(r, 800));

  const buf = await page.pdf({
    format: PAGE_FORMAT,
    printBackground: true,
    preferCSSPageSize: false,
    margin: {
      top: PAGE_MARGIN,
      bottom: PAGE_MARGIN,
      left: PAGE_MARGIN,
      right: PAGE_MARGIN,
    },
    displayHeaderFooter: false,
  });

  fs.writeFileSync(outPath, buf);
  await browser.close();
  console.log(`Saved detailed deck to ${outPath} (${buf.length} bytes)`);

  // Post-step: shrink the file. Chromium embeds a separate font subset per
  // page, which bloats this deck (21.3 MB of which only ~3 MB was image
  // data); a Ghostscript rewrite de-duplicates them. Guarded so a failed
  // rewrite can never replace a good export.
  if (optimize) {
    const opt = await optimizePdf(outPath);
    console.log(
      `[optimize-pdf] ${outName}: ${opt.before} -> ${opt.after} bytes ` +
        `(${opt.pageCount} pages, gs pages ${opt.gsPages}) — ${opt.reason}`
    );
  }

  return { outPath, bytes: buf.length };
}

module.exports = { exportDetailDeck };

if (require.main === module) {
  exportDetailDeck().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
