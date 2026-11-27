/*
 * optimize-pdf.js — Ghostscript size-optimisation post-step for exported PDFs.
 *
 * WHY
 * ---
 * Chromium's print engine embeds a separate subset of every font per page,
 * which makes these decks come out enormous (the detailed deck was 21.3 MB,
 * of which only ~3 MB was actual image data). Rewriting the PDF through
 * Ghostscript's pdfwrite device de-duplicates and re-subsets those fonts
 * and recompresses the streams, typically shrinking the file several-fold
 * with no visible change.
 *
 * SAFETY
 * ------
 * A failed or partial gs run must never destroy a good export, so:
 *
 *   - gs writes to a TEMP file next to the target; the target is only
 *     replaced by an atomic rename once gs has exited 0.
 *   - the page count of the rewritten file is compared against the page
 *     count of the original. If it differs, the rewrite is discarded and
 *     the original (uncompressed) file is kept.
 *   - if gs is not installed, the step is skipped silently and the
 *     uncompressed export is left in place.
 */

const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

/** Resolve the ghostscript binary, or null when it is not available. */
function findGhostscript() {
  const candidates = [process.env.GS_PATH, "gs", "gswin64c"].filter(Boolean);
  for (const bin of candidates) {
    try {
      execFileSync(bin, ["--version"], { stdio: ["ignore", "pipe", "ignore"] });
      return bin;
    } catch (_) {
      /* try the next candidate */
    }
  }
  return null;
}

/** Count pages in a PDF. pdf-lib's load() is async, so this is async too. */
async function countPages(pdfPath) {
  const { PDFDocument } = require("pdf-lib");
  const doc = await PDFDocument.load(fs.readFileSync(pdfPath));
  return doc.getPageCount();
}

/**
 * Rewrite `pdfPath` in place through Ghostscript.
 *
 * @returns {Promise<{ok: boolean, before: number, after: number,
 *          pageCount: number|null, gsPages: number|null, reason: string}>}
 */
async function optimizePdf(pdfPath) {
  const before = fs.statSync(pdfPath).size;
  const gs = findGhostscript();
  if (!gs) {
    return {
      ok: false,
      before,
      after: before,
      pageCount: null,
      gsPages: null,
      reason: "ghostscript not found on PATH — skipped optimisation",
    };
  }

  let pageCount;
  try {
    pageCount = await countPages(pdfPath);
  } catch (err) {
    return {
      ok: false,
      before,
      after: before,
      pageCount: null,
      gsPages: null,
      reason: `could not read original page count: ${err.message}`,
    };
  }

  const tmpPath = path.join(
    path.dirname(pdfPath),
    `.${path.basename(pdfPath)}.gs-${process.pid}-${Date.now()}.tmp`
  );

  const args = [
    "-sDEVICE=pdfwrite",
    "-dPDFSETTINGS=/prepress",
    "-dCompatibilityLevel=1.7",
    "-dBATCH",
    "-dNOPAUSE",
    "-dQUIET",
    `-sOutputFile=${tmpPath}`,
    pdfPath,
  ];

  let gsOk = false;
  let gsError = "";
  try {
    execFileSync(gs, args, { stdio: ["ignore", "ignore", "pipe"] });
    gsOk = true;
  } catch (err) {
    gsError = (err.stderr && err.stderr.toString()) || err.message;
  }

  if (!gsOk || !fs.existsSync(tmpPath) || fs.statSync(tmpPath).size === 0) {
    try {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
    } catch (_) {}
    return {
      ok: false,
      before,
      after: before,
      pageCount,
      gsPages: null,
      reason: `ghostscript failed: ${gsError.split("\n")[0] || "unknown error"}`,
    };
  }

  // Verify the rewrite did not change the page count — a page-count change
  // means gs mangled the document and the original must be kept.
  let gsPages = null;
  try {
    gsPages = await countPages(tmpPath);
  } catch (err) {
    try {
      fs.unlinkSync(tmpPath);
    } catch (_) {}
    return {
      ok: false,
      before,
      after: before,
      pageCount,
      gsPages: null,
      reason: `rewritten file is unreadable: ${err.message}`,
    };
  }

  if (gsPages !== pageCount) {
    try {
      fs.unlinkSync(tmpPath);
    } catch (_) {}
    return {
      ok: false,
      before,
      after: before,
      pageCount,
      gsPages,
      reason: `page count changed ${pageCount} -> ${gsPages} — discarded rewrite`,
    };
  }

  const after = fs.statSync(tmpPath).size;
  // Only keep the rewrite if it is actually smaller.
  if (after >= before) {
    try {
      fs.unlinkSync(tmpPath);
    } catch (_) {}
    return {
      ok: false,
      before,
      after: before,
      pageCount,
      gsPages,
      reason: `rewrite was not smaller (${after} >= ${before}) — kept original`,
    };
  }

  // Atomic replace.
  fs.renameSync(tmpPath, pdfPath);
  return {
    ok: true,
    before,
    after,
    pageCount,
    gsPages,
    reason: "optimised with ghostscript",
  };
}

module.exports = { optimizePdf, countPages, findGhostscript };

if (require.main === module) {
  const target = process.argv[2];
  if (!target) {
    console.error("usage: node optimize-pdf.js <file.pdf>");
    process.exit(1);
  }
  optimizePdf(path.resolve(target)).then((res) => {
    console.log(
      `[optimize-pdf] ${path.basename(target)}: ${res.before} -> ${res.after} bytes ` +
        `(${res.pageCount} pages, gs pages ${res.gsPages}) — ${res.reason}`
    );
    process.exit(0);
  });
}
