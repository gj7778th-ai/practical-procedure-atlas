# Project rules

- Procedure content lives in `src/content/catalog.json` (metadata) and `src/content/procedures/<slug>.json` (bodies, lazy-loaded via import.meta.glob) — keeps long text out of the main bundle.
- Content is generated from the user's uploaded handbook/PDFs by a one-off Python import; edit the JSON directly for corrections.
- Illustrations and original PDFs are Lovable Assets pointers in `src/assets/plates` and `src/assets/sources`; never commit the binaries.
- Bookmarks, recently viewed and checklist ticks are device-only (localStorage via `useLocalStore`, server snapshot = fallback) to avoid hydration mismatch.
- LA dose limits in `src/lib/la-dose.ts` follow handbook Sheet 003; covered by `src/test/la-dose.test.ts`.
- SAFPM chapters (`safpm-NNN-*`) came from the user's app_patch_safpm pack; where a handbook `chapter-NNN` page already existed, SAFPM text was appended to it (headings prefixed "SAFPM text —") instead of duplicating the page.
