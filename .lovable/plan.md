# GP Procedures Atlas — practical procedures & skin surgery app

A study and quick-reference app for general / family practice, built from your uploaded handbook, revision notes, procedure sheets and source companions.

## What you'll get
- **Home**: search bar, section cards (Skin Surgery Fundamentals, Advancement, Rotation, Transposition flaps, Special Sites, Grafts & Salvage, ENT & Minor Procedures, Eye/ENT/Dermatology Vol 2, General Practical Procedures).
- **Procedure library**: filter by section and difficulty; each procedure has a sheet number and title (e.g. "Sheet 022 — Rhomboid (Limberg) Flap", "Procedure 025 — Ear foreign body removal").
- **Procedure page**, in a consistent layout: summary table, principle, indications, contraindications, equipment, step-by-step technique, key sutures, complications & management, references. The page also carries the illustrations taken from your PDFs.
- **Interactive operative checklist** on each procedure that you tick off before or during a case.
- **Quick tools**: a local anaesthetic maximum-dose calculator (lignocaine with and without adrenaline, bupivacaine, by weight), a table of excision margins, and a guide to antibiotic prophylaxis.
- **Bookmarks** and "recently viewed", kept on this device.
- **Revision mode**: flashcards and short quizzes generated from each sheet's key points.
- Clean clinical design (deep teal and warm off-white, colour-coded by section), readable on a phone at the bedside.

## Content import
1. Parse the Markdown handbook into structured procedures (Sheets 001–044).
2. Extract text and figures from the PDFs (revision notes, Sheets 1 & 2, Procedures 001–030 and drafts, Volume 2 companion) and merge them into the same structure, removing duplicates where the same sheet appears more than once.
3. Store the illustrations as hosted images and link them to their procedures.
4. Clear out leftover chat-transcript text ("You said / ChatGPT said").

## Technical details
- TanStack Start routes: `/`, `/procedures` (search params for section, difficulty and query), `/procedures/$slug`, `/tools/*`, `/revision`, `/bookmarks`.
- Content is stored as typed JSON/TS data modules split per section, so the pages can be prerendered with no backend. Bookmarks and checklist state live in localStorage behind client-only guards.
- Figures are extracted with pdfimages/pypdf, then uploaded via lovable-assets.
- Search is a client-side fuzzy index over titles, sections and keywords.
- Unit test for the local anaesthetic dose calculator: lignocaine 3 mg/kg (7 mg/kg with adrenaline), bupivacaine 2 mg/kg, plus maximum caps.

## Optional ideas
- User accounts with Lovable Cloud, so bookmarks and progress sync across devices.
- AI tutor that answers questions grounded in the sheets.
- PDF export of a single procedure sheet.
