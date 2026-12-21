/*
 * export-combined-pdf.js — the whole pitch deck as ONE PDF.
 *
 * WHY
 * ---
 * The repo ships two PDFs:
 *
 *   - Jedlik-Pitch-Deck-Brief.pdf    — "/"        landscape 16:9 slides
 *   - Jedlik-Pitch-Deck-Detailed.pdf  — "/detail"  paginated Letter document
 *
 * But "the pitch deck" that gets emailed to an investor is one document, not
 * two attachments, and the ask was for ALL of the deck's content in a single
 * PDF. So this script exports both halves and merges them into
 * Jedlik-Pitch-Deck-Complete.pdf:
 *
 *   pages 1..n   the brief deck, one landscape slide per section
 *   pages n+1..m the data room, Letter portrait, as it prints
 *
 * The two halves keep their own page geometry on purpose — the slides are
 * meant to be read on a screen and the data room is meant to be printed. A
 * PDF carries mixed page sizes natively, so nothing is reflowed or scaled
 * to force them together.
 *
 * The brief-deck half is exported through export-pdf.js, so it carries the
 * same PDF-only copy overrides (the "paid engagement" framing) as the
 * standalone brief PDF. The data room has no traction section, so it is
 * unaffected by those overrides.
 */

const path = require("path");
const fs = require("fs");
const os = require("os");
const { PDFDocument } = require("pdf-lib");
const { optimizePdf } = require("./optimize-pdf");
const { exportBriefDeck } = require("./export-pdf");
const { exportDetailDeck } = require("./export-detail-pdf");

(async () => {
  const base = (process.env.EXPORT_URL || "http://localhost:3000").replace(
    /\/+$/,
    ""
  );
  const outName =
    process.env.EXPORT_OUT || "Jedlik-Pitch-Deck-Complete.pdf";
  const outPath = path.resolve(__dirname, "..", outName);

  // Each half is exported to a temp file first: the exporters need a real
  // path (they post-process the file in place), and the merged document
  // should never be built on top of a half-written export.
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "jedlik-pdf-"));
  const briefPath = path.join(tmpDir, "brief.pdf");
  const detailPath = path.join(tmpDir, "detail.pdf");

  try {
    await exportBriefDeck({
      url: base,
      outPath: briefPath,
      optimize: false,
    });
    await exportDetailDeck({
      url: `${base}/detail`,
      outPath: detailPath,
      optimize: false,
    });

    const merged = await PDFDocument.create();
    for (const srcPath of [briefPath, detailPath]) {
      const src = await PDFDocument.load(fs.readFileSync(srcPath));
      const pages = await merged.copyPages(src, src.getPageIndices());
      pages.forEach((p) => merged.addPage(p));
    }

    const bytes = await merged.save();
    fs.writeFileSync(outPath, bytes);
    console.log(
      `Saved combined deck — ${merged.getPageCount()} pages, ${bytes.length} bytes — to ${outPath}`
    );

    // Post-step: shrink the file (Chromium embeds a font subset per page).
    const opt = await optimizePdf(outPath);
    console.log(
      `[optimize-pdf] ${outName}: ${opt.before} -> ${opt.after} bytes ` +
        `(${opt.pageCount} pages, gs pages ${opt.gsPages}) — ${opt.reason}`
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
