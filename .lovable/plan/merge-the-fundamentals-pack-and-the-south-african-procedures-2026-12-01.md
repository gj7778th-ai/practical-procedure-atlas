# Merge the Fundamentals pack and the South African procedures pack

## What arrived
- **Fundamentals pack**: skin-surgery sheets 001–010 in the app's format, plus 10 new diagrams. Sheets 004 (suture materials), 005 (suturing techniques) and 008 (undermining and haemostasis) are new; the other 7 already exist in the app.
- **South African pack** (both uploads are identical): 112 chapters of the SA family practice manual, re-sorted under standard headings (Overview, Indications, Contraindications, Preparation, Equipment, Procedure, Pitfalls, Complications, Follow-up), with a list of dose sentences and SA-specific sentences flagged for checking.

## What changes in the app
1. **Skin surgery fundamentals**
   - Add sheets 004, 005 and 008 as new pages in the Skin surgery section, ordered 001→010 so the section starts with the fundamentals.
   - The pack says to replace 7 existing pages. To keep your rule of never dropping text, the new version goes at the top of each page and the old text stays below under "Earlier handbook text".
   - Show the 10 diagrams inline in the pages they belong to.
2. **South African chapters**
   - For each of the 112 chapters: if the app already has the matching SAFPM page, swap its raw text for the cleaner version under standard headings (nothing removed, only reorganised). If there is no page yet, add one in the right section.
   - Each page gets a yellow "Check for Australian practice" box listing the flagged dose and SA-specific sentences, so you can see what needs adapting.
   - Keep the "historical South African guidance" label and the surgical-training warning.
3. Show the new procedure count on the home page and check a few pages in the preview.

## Not included
- No clinical rewriting of the SA text into Australian practice yet: the pack only flags sentences. That can be a later step, chapter by chapter, starting with the ones the worksheet ranks highest.
- The private source map stays out of the app.

## Technical details
- Diagrams: upload each SVG with lovable-assets to `src/assets/diagrams/*.svg.asset.json`; at import, rewrite `![](diagrams/fundamentals-NN.svg)` links to the asset URLs.
- Fundamentals bodies: merge `{sections, checklist}` into `src/content/procedures/sheet-00N-*.json`; prior sections are kept and given "Earlier handbook text —" headings; checklists are combined and de-duplicated.
- SA pack: match by chapter number to `safpm-NNN-*` slugs in `catalog.json`; new chapters get slugs `safpm-NNN-<title>` and a section mapped from the pack's section name to the `sections.ts` ids. Review notes become a `> [!warning]`-style section "Check for Australian practice".
- Run a one-off Python merge script in /tmp; run vitest; Playwright check of sheet-004, one merged sheet, and one new SA chapter.
- Update the AGENTS.md rule on the content import.
