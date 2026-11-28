# Full handbook import: every chapter, all text kept, pictures kept

Your new Clinical & Surgical Procedures colour handbook has 385 pages: 100 chapters across eight areas (child & neonatal, adult & respiratory, eye/ENT/dermatology, women's health & obstetrics, emergency, orthopaedics, surgery & urology, anaesthesia). Right now many of those procedures only link to scanned pages. This plan turns every chapter into a full, readable page in the app.

## The rule
- **No text left out.** Every paragraph, list, table, caption and box in each chapter appears in the app.
- **Improved, not cut.** The text is cleaned and laid out better:
  - the two-column scan order is fixed
  - broken lines and hyphenation are joined up
  - clear headings are added: indications, contraindications, equipment, step-by-step technique, aftercare, complications
  - lists and tables are rebuilt so they are easy to read
  - wording is tightened where it reads badly, without changing or dropping any facts
- **Pictures kept.** Every figure, diagram, photo and table image is cut out of the handbook and placed inline next to its text, with its original caption (e.g. "Figure 3.1"). Each page also links to the original handbook page.
- The handbook's warning stays visible on every chapter: this is historical 2015 South African material, so check current Australian guidance before using it.

## What changes in the app
- **New sections:** Emergency procedures, Orthopaedics, Surgery & urology and Anaesthesia join the existing ones. The library grows from 98 to about 150 procedures.
- **Existing procedures that match a handbook chapter** (for example Procedure 025, ear foreign body removal) keep their revision notes. The full source chapter is added below them under an "Original handbook chapter" heading, so nothing is lost from either.
- **Procedures that showed "source pages only"** become full sheets.
- **Skin Surgery Sheets PDFs (parts 1 and 2):** their longer versions of sheets 012–015 were left out before. Their text is now added to those sheets too.
- Each chapter gets checklists and revision cards wherever its text supports them.

## Steps
1. Extract each chapter's text in correct reading order and find every figure's position and caption.
2. Crop each figure out at good resolution and store it as an image the app can show.
3. Turn each chapter into structured, tidied text with AI. An automatic check then compares word coverage against the original, and any chapter that loses content is flagged and redone.
4. Merge the chapters into the library and add the new sections.
5. Check a sample of chapters in the preview against the original pages: text complete, figures in the right place, tables readable.

## Technical details
- Text: per-page extraction with pdfplumber, splitting the columns by crop boxes, then ordering by chapter using the `CHAPTER NNN` markers (100 found).
- Figures: render pages at 200 dpi with pdftoppm. Crop around raster image bounding boxes and "Figure N.N" caption positions, export as WebP and upload via lovable-assets to `src/assets/handbook/`. Fall back to the full page image where a figure can't be isolated cleanly.
- Restructuring: a one-off script calls the Lovable AI Gateway (default model) once per chapter, with a strict "preserve every fact, number and caption" prompt. This needs Lovable Cloud enabled for the gateway key, and the app itself doesn't use AI at runtime. Coverage check: at least 95% of content words and 100% of numbers and doses from the source must appear in the output, otherwise the chapter is retried or kept as cleaned verbatim text.
- Output goes into the existing format: `catalog.json` plus a lazy-loaded `procedures/<slug>.json` for each chapter. Sections get a new `figure` block type, which the Markdown renderer shows inline.
- The full handbook PDF is uploaded as an asset for the "original page" links.

## Optional ideas
- Side-by-side view of the improved text next to the original page image.
