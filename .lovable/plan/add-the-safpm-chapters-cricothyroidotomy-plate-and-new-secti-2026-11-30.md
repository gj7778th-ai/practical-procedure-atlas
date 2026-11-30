# Add the SAFPM chapters, cricothyroidotomy plate and new sections to the app

## What you'll see
- **77 new chapters** from your South African Family Practice Manual pack, each in the same layout as existing sheets (summary, indications, equipment, steps, complications, checklist, flashcards).
- **New sections in the library**: Emergencies & resuscitation, Orthopaedics & joint injections, GP surgery & urology, Anaesthetics & sedation, plus SAFPM chapters added into the existing Obstetrics & gynaecology, Paediatrics, Adult, and Eye & ENT sections.
- **Cricothyroidotomy** shows your uploaded infographic as its illustration.
- Where a new chapter duplicates an existing page (e.g. episiotomy, IUCD, abscess drainage, sebaceous cyst, paediatric LP, Mantoux, ear care), the new full text is added to that page instead of creating a second copy — no text removed.
- Each SAFPM chapter is labelled with its source and the note that it is historical South African guidance to be checked against current Australian practice.
- The surgical-training warning appears on every surgical chapter.

## Order of work
1. Unpack `app_patch_safpm.zip`, check the 77 chapter files and catalog entries.
2. Merge sections, catalog entries and chapter bodies; merge duplicates into existing pages.
3. Upload the cricothyroidotomy infographic and link it.
4. Check library filters, search, a few chapter pages and the checklist in the preview; run tests.

## Later (separate step after you review)
- Skin Surgery Procedure Book extras (A–T flap diagrams, ECG/ABI/ventrogluteal diagrams, ABI calculator).
- Aesthetic medicine and laser sections; the earlier chat-drafted chapters (ECG, ABI, audiometry, phimosis, blocks, etc.).

## Technical details
- Sections appended to `src/content/sections.ts` from `sections_additions.ts`; entries appended to `src/content/catalog.json`; bodies copied to `src/content/procedures/safpm-*.json` (lazy-loaded glob already picks them up).
- Slug/section validation script ensures every catalog entry has a body and a known section.
- Infographic via `lovable-assets` into `src/assets/plates/`, added to `PLATES`.
