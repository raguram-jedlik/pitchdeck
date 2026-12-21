// Prefer puppeteer-core (no bundled browser) when PUPPETEER_CORE=1 is set,
// pointing at a chromium binary supplied via CHROME_PATH. Falls back to the
// full "puppeteer" package which downloads its own browser.
const useCore = process.env.PUPPETEER_CORE === "1";
const puppeteer = useCore ? require("puppeteer-core") : require("puppeteer");
const path = require("path");
const fs = require("fs");
const { PDFDocument } = require("pdf-lib");
const { optimizePdf } = require("./optimize-pdf");

/**
 * PDF-ONLY content overrides: the "paid engagement" framing.
 *
 * WHY THIS LIVES IN THE EXPORTER AND NOT IN THE DATA
 * -------------------------------------------------
 * The site and the PDF say different things about the traction rows, on
 * purpose.
 *
 * On the site the two rows read "LoI to be signed" and "In talks": that is
 * the honest state of the paperwork today, and the deck is a public page.
 *
 * In the PDF — the investor document — both engagements are PAID: the
 * customer pays us for the deployment, it is not a free pilot. That has to
 * be said out loud, because an unsigned LOI read on its own looks like a
 * giveaway, and "in talks" looks like nothing at all.
 *
 * So the framing is applied to the rendered DOM at export time only.
 * src/data/jedlikData.ts is never touched, which means the website keeps
 * its current wording, exactly as intended.
 */
async function applyPdfContentOverrides(page) {
  return await page.evaluate(() => {
    const PAID_NOTE =
      "Paid deployment — the customer pays us for it, not a free pilot.";

    // 1. The traction cards. Each card is an <li> whose header row holds
    //    the counterparty and its status, with the description in the <p>.
    const cards = Array.from(document.querySelectorAll("li")).filter((li) =>
      /Anna University|Keeta/i.test(li.textContent || "")
    );

    let badges = 0;
    let notes = 0;

    cards.forEach((li) => {
      const row = li.querySelector(":scope > div");
      const desc = li.querySelector(":scope > p");

      if (desc && !/paid deployment/i.test(desc.textContent || "")) {
        desc.textContent = `${desc.textContent.trim()} ${PAID_NOTE}`;
        notes += 1;
      }

      // The badge goes on its OWN line, below the counterparty + status
      // row. Inside that row it would wrap under the status on one card
      // and sit beside it on the other, because the two counterparty names
      // are different lengths — two cards of the same shape matter more
      // than saving a line.
      if (row && !row.parentElement.querySelector("[data-pdf-paid-badge]")) {
        const badge = document.createElement("span");
        badge.setAttribute("data-pdf-paid-badge", "1");
        badge.className =
          "mt-2 inline-block font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-ink border border-ink px-2 py-[3px]";
        badge.textContent = "Paid engagement";
        row.insertAdjacentElement("afterend", badge);
        badges += 1;
      }
    });

    // 2. The traction section's standfirst, so the page does not read as
    //    "signed + in talks" and leave the reader guessing about money.
    const sub = Array.from(document.querySelectorAll("p")).find((p) =>
      /One anchor agreement signed/i.test(p.textContent || "")
    );
    if (sub) {
      sub.textContent =
        "One anchor agreement signed, one live discussion running — and both are paid engagements, not free pilots. Both point at the same thing: institutions want an enclosed, climate-controlled commuter they can put on the road today.";
    }

    return { cards: cards.length, badges, notes, sub: !!sub };
  });
}

/**
 * exportBriefDeck — renders "/" into a landscape 16:9 slide PDF.
 *
 * Exported as a function (not only a CLI script) so that
 * scripts/export-combined-pdf.js can reuse it to build the single-file
 * version of the whole deck.
 */
async function exportBriefDeck(opts = {}) {
  const url = opts.url || process.env.EXPORT_URL || "http://localhost:3000";
  // Output name is overridable so the brief deck and the detailed deck can
  // be exported by different scripts without editing this file.
  const outName =
    opts.outName || process.env.EXPORT_OUT || "Jedlik-Pitch-Deck-Brief.pdf";
  const outPath = opts.outPath || path.resolve(__dirname, "..", outName);
  const optimize = opts.optimize !== false;
  const contentViewportWidth = 1440;
  // Standard 16:9 widescreen slide size, matching a presentation deck.
  const PAGE_W = 1920;
  const PAGE_H = 1080;

  const launchOpts = { headless: "new" };
  if (process.env.CHROME_PATH) launchOpts.executablePath = process.env.CHROME_PATH;
  // Chromium's sandbox needs kernel features unavailable in containers, and
  // shm is typically tiny here — disable both so headless rendering works.
  launchOpts.args = [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-dev-shm-usage",
    "--disable-gpu",
  ];
  // Raster scale for the captured frames. 2 keeps every photo crisp but
  // makes the file large when Ghostscript is unavailable to re-compress it;
  // 1 is a quarter of the pixels and still fine for a deck that is read on
  // screen. Ghostscript, when present, shrinks the result either way.
  const dsf = Number(process.env.EXPORT_DSF || 2);
  const browser = await puppeteer.launch(launchOpts);
  const page = await browser.newPage();
  await page.setViewport({ width: contentViewportWidth, height: 900, deviceScaleFactor: dsf });

  // Render with motion reduced: the deck's marquee then renders its track
  // without the animation class, and framer-motion resolves to the final
  // state instead of animating. A PDF cannot animate anyway.
  if (typeof page.emulateMediaFeatures === "function") {
    await page.emulateMediaFeatures([
      { name: "prefers-reduced-motion", value: "reduce" },
    ]);
  }

  await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });

  // Pin <main> to a fixed layout width for the rest of this script. Without
  // this, switching the browser viewport to the wider PAGE_W frame later
  // (so the fixed header aligns with the slide) would make <main> reflow to
  // fill that width, invalidating any height measured beforehand — that
  // mismatch was cutting content off mid-section.
  await page.addStyleTag({
    content: `main { width: ${contentViewportWidth}px !important; max-width: ${contentViewportWidth}px !important; }`,
  });

  // Kill smooth-scroll so our programmatic scrolling is instant/predictable.
  await page.addStyleTag({ content: "html { scroll-behavior: auto !important; }" });

  // Scroll down in small steps so every IntersectionObserver / whileInView
  // trigger fires exactly as it would for a real visitor, then give the
  // last animations time to settle before scrolling back to the top.
  await page.evaluate(async () => {
    const step = 300;
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));
    let last = -1;
    while (true) {
      const scrollHeight = document.body.scrollHeight;
      window.scrollBy(0, step);
      await delay(120);
      if (window.scrollY === last || window.scrollY + window.innerHeight >= scrollHeight) {
        break;
      }
      last = window.scrollY;
    }
    await delay(1000);
    window.scrollTo(0, 0);
    await delay(500);
  });

  // Freeze everything at its final resolved state and strip animation/
  // transition so the PDF renders crisp, fully-settled frames. Some
  // whileInView elements (e.g. the persona cards) never fire their
  // IntersectionObserver during fast programmatic scrolling and are left
  // at their `initial` opacity:0/translateY — force every framer-motion
  // inline style to its resolved end-state so nothing is left invisible.
  //
  // Also strip the PDF-only exclusions: the red "Invest in us" button in
  // the header, and the verdict section (Section 12, the interactive
  // feedback block), which doesn't make sense as a static page.
  await page.addStyleTag({
    content: `
      *, *::before, *::after {
        animation-play-state: paused !important;
        animation-delay: -9999s !important;
        transition: none !important;
      }
      .section-reveal { opacity: 1 !important; transform: none !important; }
      [style*="opacity"] { opacity: 1 !important; }
      [style*="transform"]:not(main) { transform: none !important; }
      header > button { display: none !important; }
    `,
  });

  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 500));

  // ---------------------------------------------------------------------
  // Force every image to load before capture.
  //
  // WHY
  // ---
  // Some sections (e.g. "Section 09 - Building the E-POD") render their
  // photos inside a horizontally scrolling marquee: the track is a
  // `w-max` flex row holding the photo list twice, so it is many times
  // wider than the viewport. The photos are `loading="lazy"`, and
  // Chrome's lazy heuristic only fetches images it considers near the
  // viewport - which, for a track that extends thousands of pixels
  // sideways, is just the first couple of photos. The remaining photos
  // are never requested, so the section captures as an empty page with
  // only its eyebrow text.
  //
  // The fix is exporter-side on purpose: this is a static-document
  // problem, not a website bug, and the site must behave exactly as it
  // does for real visitors.
  //
  // A PDF cannot animate, so a marquee strip is the wrong output anyway.
  // We rewrite the marquee DOM for capture: lay the photos out as a
  // static, fully visible grid with no animation and no mask/clipping,
  // then wait for every image to decode. The result is a grid of build
  // photos on the page instead of a blank one.
  // ---------------------------------------------------------------------
  const imageStats = await page.evaluate(async () => {
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));
    const withTimeout = (p, ms) =>
      Promise.race([p, new Promise((r) => setTimeout(r, ms))]);

    // 1. Find marquee-like tracks: the innermost element that directly
    //    holds the duplicated photo list. Matching on the images rather
    //    than on a CSS class means this keeps working whether or not the
    //    animation class is applied (e.g. under prefers-reduced-motion).
    const tracks = [];
    document.querySelectorAll("div").forEach((el) => {
      const kids = Array.from(el.children);
      const imgs = kids.filter((c) => c.tagName === "IMG");
      // A marquee track is a row whose children are (mostly) images.
      if (imgs.length >= 4 && imgs.length / kids.length >= 0.8) {
        tracks.push(el);
      }
    });
    // Keep only the innermost such tracks (drop ones nested in another).
    const marqueeTracks = tracks.filter(
      (t) => !tracks.some((o) => o !== t && t.contains(o))
    );

    // 2. Rewrite each track as a static, visible grid.
    marqueeTracks.forEach((track) => {
      const wrap = track.parentElement;
      if (wrap) {
        // Remove the edge fade mask and any overflow clipping so nothing
        // hides the photos.
        wrap.style.overflow = "visible";
        wrap.style.webkitMaskImage = "none";
        wrap.style.maskImage = "none";
        wrap.style.height = "auto";
      }
      track.style.animation = "none";
      track.style.transform = "none";
      track.style.width = "100%";
      track.style.maxWidth = "100%";
      track.style.display = "grid";
      track.style.gridTemplateColumns = "repeat(4, minmax(0, 1fr))";
      track.style.gap = "8px";
      track.style.flexWrap = "nowrap";

      // 3. Drop the duplicated half of the photo list (the marquee renders
      //    the photos twice so it can loop seamlessly).
      const seen = new Set();
      Array.from(track.querySelectorAll("img")).forEach((img) => {
        const src = img.getAttribute("src");
        if (seen.has(src)) {
          img.remove();
          return;
        }
        seen.add(src);
        // Fill the grid cell.
        img.style.width = "100%";
        img.style.height = "200px";
        img.style.objectFit = "cover";
        img.removeAttribute("loading");
      });
    });

    // 4. Force every remaining image on the page to load eagerly and wait
    //    for it (with a timeout so the export can never deadlock).
    const imgs = Array.from(document.images);
    imgs.forEach((img) => {
      img.loading = "eager";
      if (!img.getAttribute("src") && !img.getAttribute("srcset")) {
        return;
      }
    });
    await withTimeout(
      Promise.all(
        imgs.map((img) =>
          img.complete && img.naturalWidth > 0
            ? Promise.resolve()
            : new Promise((res) => {
                img.addEventListener("load", res, { once: true });
                img.addEventListener("error", res, { once: true });
              })
        )
      ),
      10000
    );

    // 5. Give the browser a moment to decode the freshly loaded images.
    await withTimeout(
      Promise.all(
        imgs
          .filter((img) => img.decode)
          .map((img) =>
            img.decode().catch(() => undefined)
          )
      ),
      10000
    );
    if (document.fonts && document.fonts.ready) {
      await withTimeout(document.fonts.ready, 10000);
    }
    await delay(300);

    const loaded = imgs.filter((i) => i.complete && i.naturalWidth > 0).length;
    return {
      marqueeTracks: marqueeTracks.length,
      images: imgs.length,
      loaded,
    };
  });
  console.log(
    `[export-pdf] images: ${imageStats.loaded}/${imageStats.images} loaded ` +
      `(${imageStats.marqueeTracks} marquee track(s) rewritten as static grids)`
  );

  // PDF-only copy overrides (the "paid engagement" framing). Applied to the
  // rendered DOM, so the website keeps its own wording.
  const overrides = await applyPdfContentOverrides(page);
  console.log(
    `[export-pdf] content overrides: ${overrides.cards} traction card(s), ` +
      `${overrides.badges} paid badge(s), ${overrides.notes} note(s), ` +
      `standfirst ${overrides.sub ? "updated" : "not found"}`
  );

  // Build the page groups: each top-level block starts a new page unless it
  // has no eyebrow label of its own (e.g. the E-POD reveal stage that
  // immediately follows the "Unveil" tease) — those merge into the previous
  // page. The verdict section (Feedback) is dropped entirely.
  //
  // The deck's sections live inside <div class="deck-shell"> (a wrapper added
  // when the deck was rebuilt), so they are no longer direct children of
  // <main>. Select the shell's sections plus the footer so page grouping still
  // matches the deck's visual sections.
  const groupCount = await page.evaluate(() => {
    const shell = document.querySelector("main .deck-shell");
    const sections = shell
      ? Array.from(shell.querySelectorAll(":scope > section"))
      : Array.from(document.querySelectorAll("main > section"));
    const footer = document.querySelector("main > footer");
    const blocks = footer ? [...sections, footer] : sections;
    const feedback = blocks.find((el) => /Your Verdict/i.test(el.textContent || ""));
    if (feedback) feedback.style.display = "none";
    const kept = blocks.filter((el) => el !== feedback);

    const groups = [];
    kept.forEach((el, i) => {
      const hasEyebrow = !!el.querySelector(".eyebrow");
      const isFooter = el.tagName === "FOOTER";
      if (i === 0 || hasEyebrow || isFooter) {
        groups.push([el]);
      } else {
        groups[groups.length - 1].push(el);
      }
    });

    window.__pdfGroups = groups;
    window.__pdfAllBlocks = kept;
    groups.forEach((g, gi) => g.forEach((el) => el.setAttribute("data-pdf-group", String(gi))));
    return groups.length;
  });

  const buffers = [];
  for (let i = 0; i < groupCount; i++) {
    // Show only this group's elements; measure their combined natural size.
    const { naturalWidth, naturalHeight, bg } = await page.evaluate((index) => {
      const all = window.__pdfAllBlocks;
      all.forEach((el) => {
        const gi = Number(el.getAttribute("data-pdf-group"));
        el.style.display = gi === index ? "" : "none";
      });
      window.scrollTo(0, 0);

      const groupEls = window.__pdfGroups[index];
      const first = groupEls[0].getBoundingClientRect();
      const last = groupEls[groupEls.length - 1].getBoundingClientRect();
      const width = Math.max(...groupEls.map((el) => el.getBoundingClientRect().width));
      const height = last.bottom - first.top;
      const bgColor = getComputedStyle(groupEls[0]).backgroundColor;
      return { naturalWidth: width, naturalHeight: height, bg: bgColor };
    }, i);

    const scale = Math.min(PAGE_W / naturalWidth, PAGE_H / naturalHeight, 1) * 0.99;
    const offsetX = Math.round((PAGE_W - naturalWidth * scale) / 2);
    const offsetY = Math.round((PAGE_H - naturalHeight * scale) / 2);

    // Resize the real viewport to the target page frame so the fixed header
    // (logo) aligns with it too, then scale + center <main> inside it.
    await page.setViewport({ width: PAGE_W, height: PAGE_H, deviceScaleFactor: dsf });
    await page.evaluate(
      ({ scale, offsetX, offsetY, bg }) => {
        const main = document.querySelector("main");
        main.style.transformOrigin = "top left";
        main.style.transform = `scale(${scale})`;
        main.style.position = "fixed";
        main.style.left = `${offsetX}px`;
        main.style.top = `${offsetY}px`;
        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
        document.body.style.margin = "0";
        document.body.style.background = bg && bg !== "rgba(0, 0, 0, 0)" ? bg : "#ffffff";
      },
      { scale, offsetX, offsetY, bg }
    );

    const buf = await page.pdf({
      printBackground: true,
      width: `${PAGE_W}px`,
      height: `${PAGE_H}px`,
      pageRanges: "1",
    });
    buffers.push(buf);

    // Reset positioning before the next iteration measures fresh.
    await page.evaluate(() => {
      const main = document.querySelector("main");
      main.style.transform = "";
      main.style.position = "";
      main.style.left = "";
      main.style.top = "";
    });
    await page.setViewport({ width: contentViewportWidth, height: 900, deviceScaleFactor: dsf });
  }

  const merged = await PDFDocument.create();
  for (const buf of buffers) {
    const src = await PDFDocument.load(buf);
    const pages = await merged.copyPages(src, src.getPageIndices());
    pages.forEach((p) => merged.addPage(p));
  }
  const mergedBytes = await merged.save();
  fs.writeFileSync(outPath, mergedBytes);

  await browser.close();
  console.log(`Saved ${groupCount} pages to`, outPath);

  // Post-step: shrink the file. Chromium embeds a separate font subset per
  // page, which bloats these decks; a Ghostscript rewrite de-duplicates
  // them. Guarded so a failed rewrite can never replace a good export.
  if (optimize) {
    const opt = await optimizePdf(outPath);
    console.log(
      `[optimize-pdf] ${outName}: ${opt.before} -> ${opt.after} bytes ` +
        `(${opt.pageCount} pages, gs pages ${opt.gsPages}) — ${opt.reason}`
    );
  }

  return { outPath, pages: groupCount, bytes: mergedBytes.length };
}

module.exports = { exportBriefDeck, applyPdfContentOverrides };

if (require.main === module) {
  exportBriefDeck().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
