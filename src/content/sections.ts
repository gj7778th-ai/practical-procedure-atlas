export type Group = "skin" | "procedures";
export interface SectionDef { id: string; label: string; group: Group; blurb: string; tone: string }

// tone = CSS variable name defined in styles.css
export const SECTIONS: SectionDef[] = [
  { id: "fundamentals", label: "Skin surgery fundamentals", group: "skin", blurb: "Instruments, tension lines, anaesthesia, biopsy, margins, wound care", tone: "sec-1" },
  { id: "advancement", label: "Advancement flaps", group: "skin", blurb: "U-plasty, A–T, H-flap, V–Y, island pedicle", tone: "sec-2" },
  { id: "rotation", label: "Rotation flaps", group: "skin", blurb: "Semicircular, double rotation, O–S, O–Z", tone: "sec-3" },
  { id: "transposition", label: "Transposition flaps", group: "skin", blurb: "Rhomboid, Dufourmentel, bilobed, banner and more", tone: "sec-4" },
  { id: "special-sites", label: "Special anatomical sites", group: "skin", blurb: "Ear, lip and nose reconstruction", tone: "sec-5" },
  { id: "grafts", label: "Grafts & complex closures", group: "skin", blurb: "Skin grafts, Z-plasty, keystone flap, flap salvage", tone: "sec-6" },
  { id: "minor-surgery", label: "Minor skin procedures", group: "skin", blurb: "Cysts, toenails, abscesses, cryotherapy, ulcers, foreign bodies", tone: "sec-1" },
  { id: "aesthetics", label: "Skin treatments, aesthetics & body contouring", group: "skin", blurb: "Radiofrequency, resurfacing, rejuvenation and aesthetic treatment safety", tone: "sec-6" },
  { id: "emergency", label: "Emergencies & resuscitation", group: "procedures", blurb: "Airway, chest drain, lines, trauma survey, transfusion, wound care", tone: "sec-1" },
  { id: "orthopaedics", label: "Orthopaedics & joint injections", group: "procedures", blurb: "Shoulder, elbow, wrist, knee, ankle, casts, reductions", tone: "sec-4" },
  { id: "surgery-gp", label: "General practice surgery", group: "procedures", blurb: "Vasectomy, circumcision, catheter, proctoscopy, biopsy, debridement", tone: "sec-5" },
  { id: "anaesthetics", label: "Anaesthetics & sedation", group: "procedures", blurb: "Oxygen, spinal, sedation, airway, muscle relaxants", tone: "sec-2" },
  { id: "ent", label: "ENT procedures", group: "procedures", blurb: "Ear foreign bodies, examination, tonsils, quinsy, epistaxis", tone: "sec-3" },
  { id: "paediatrics", label: "Paediatrics & neonatal", group: "procedures", blurb: "Immunisation, IV and IO access, LP, neonatal care", tone: "sec-5" },
  { id: "adult", label: "Adult & respiratory", group: "procedures", blurb: "LP, diabetic foot, spirometry, pleural procedures, injections", tone: "sec-2" },
  { id: "eye-ent", label: "Eye & nose", group: "procedures", blurb: "Eye examination and treatment, nasal foreign body", tone: "sec-4" },
  { id: "derm-minor", label: "Dermatology & minor surgery (source)", group: "procedures", blurb: "Original Volume 2 chapters: biopsy, cysts, warts, suturing, abscess", tone: "sec-6" },
  { id: "obgyn", label: "Obstetrics & gynaecology (source)", group: "procedures", blurb: "Original Volume 2 chapters: delivery, repair, screening, contraception", tone: "sec-3" },
];

export const sectionById = (id: string) => SECTIONS.find((s) => s.id === id);
