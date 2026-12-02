# Project rules

- Procedure content lives in `src/content/catalog.json` (metadata) and `src/content/procedures/<slug>.json` (bodies, lazy-loaded via import.meta.glob) — keeps long text out of the main bundle.
- Content is generated from the user's uploaded handbook/PDFs by a one-off Python import; edit the JSON directly for corrections.
- Illustrations and original PDFs are Lovable Assets pointers in `src/assets/plates` and `src/assets/sources`; never commit the binaries.
- Bookmarks, recently viewed and checklist ticks are device-only (localStorage via `useLocalStore`, server snapshot = fallback) to avoid hydration mismatch.
- LA dose limits in `src/lib/la-dose.ts` follow handbook Sheet 003; covered by `src/test/la-dose.test.ts`.
- SAFPM chapters (`safpm-NNN-*`) came from the user's app_patch_safpm pack; where a handbook `chapter-NNN` page already existed, SAFPM text was appended to it (headings prefixed "SAFPM text —") instead of duplicating the page.
- The SA modify pack (Dec 2026) replaced raw SAFPM bodies with its standard-heading version ; review boxes were later removed and South Africa / health-system names stripped at the user's request (source shown as "Family Practice Manual", code "FPM"); chapters already merged into `chapter-NNN` pages were skipped. Fundamentals sheets 001–010 put new text first and keep prior text under "Earlier handbook text —" headings (never drop text). Diagrams are asset pointers in `src/assets/diagrams`.
- Detailed procedure patch imports use the existing catalog/body schema and inline asset URLs; preserve source sections and keep clinical clarifications in a separately labelled section so source text and editorial updates remain distinguishable.
