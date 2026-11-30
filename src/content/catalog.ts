import raw from "./catalog.json";
import type { ProcedureBody, ProcedureMeta } from "./types";
import { SECTIONS } from "./sections";
import plate01 from "@/assets/plates/plate_01.webp.asset.json";
import plate02 from "@/assets/plates/plate_02.webp.asset.json";
import plate03 from "@/assets/plates/plate_03.webp.asset.json";
import plate04 from "@/assets/plates/plate_04.webp.asset.json";
import plate05 from "@/assets/plates/plate_05.webp.asset.json";
import plate06 from "@/assets/plates/plate_06.webp.asset.json";
import plate07 from "@/assets/plates/plate_07.webp.asset.json";
import plate08 from "@/assets/plates/plate_08_cricothyroidotomy.png.asset.json";
import src1 from "@/assets/sources/procedures_001-030_source_companion.pdf.asset.json";
import src2 from "@/assets/sources/volume_2_source_companion.pdf.asset.json";
import src3 from "@/assets/sources/colourful_revision_notes.pdf.asset.json";
import src4 from "@/assets/sources/skin_surgery_sheets.pdf.asset.json";
import src5 from "@/assets/sources/skin_surgery_sheets2.pdf.asset.json";
import src6 from "@/assets/sources/australian_family_practice_illustrated_16-18.pdf.asset.json";
import src7 from "@/assets/sources/australian_family_practice_illustrated_19-22.pdf.asset.json";
import src8 from "@/assets/sources/australian_family_practice_illustrated_25-28.pdf.asset.json";
import src9 from "@/assets/sources/procedure_003_revised_illustrated.pdf.asset.json";

export const CATALOG = raw as ProcedureMeta[];

const sectionOrder = new Map(SECTIONS.map((s, i) => [s.id, i]));
export const SORTED = [...CATALOG].sort(
  (a, b) => (sectionOrder.get(a.section) ?? 99) - (sectionOrder.get(b.section) ?? 99) || a.num - b.num,
);

export const PLATES: Record<string, { url: string; title: string }> = {
  "01": { url: plate01.url, title: "Plate 01 — Local anaesthesia technique" },
  "02": { url: plate02.url, title: "Plate 02 — Advancement flaps" },
  "03": { url: plate03.url, title: "Plate 03 — Rotation flaps" },
  "04": { url: plate04.url, title: "Plate 04 — Transposition flaps" },
  "05": { url: plate05.url, title: "Plate 05 — Special anatomical sites" },
  "06": { url: plate06.url, title: "Plate 06 — Grafts and complex closures" },
  "07": { url: plate07.url, title: "Plate 07 — Diagnostic biopsies and margins" },
  "08": { url: plate08.url, title: "Plate 08 — Emergency cricothyroidotomy: steps, equipment and complications" },
};

export const SOURCE_FILES: Record<string, { url: string; title: string }> = {
  "procedures_001-030_source_companion": { url: src1.url, title: "Procedures 001–030 source companion" },
  volume_2_source_companion: { url: src2.url, title: "Volume 2 source companion" },
  colourful_revision_notes: { url: src3.url, title: "Colourful revision notes" },
  skin_surgery_sheets: { url: src4.url, title: "Skin surgery sheets (part 1)" },
  skin_surgery_sheets2: { url: src5.url, title: "Skin surgery sheets (part 2)" },
  "australian_family_practice_illustrated_16-18": { url: src6.url, title: "Australian Family Practice — chapters 16–18" },
  "australian_family_practice_illustrated_19-22": { url: src7.url, title: "Australian Family Practice — chapters 19–22" },
  "australian_family_practice_illustrated_25-28": { url: src8.url, title: "Australian Family Practice — chapters 25–28" },
  procedure_003_revised_illustrated: { url: src9.url, title: "Procedure 003 — revised illustrated draft" },
};

export const getMeta = (slug: string) => CATALOG.find((c) => c.slug === slug);

const bodies = import.meta.glob<ProcedureBody>("./procedures/*.json", { import: "default" });
export async function loadBody(slug: string): Promise<ProcedureBody | null> {
  const loader = bodies[`./procedures/${slug}.json`];
  return loader ? await loader() : null;
}

export function searchCatalog(q: string, list: ProcedureMeta[] = SORTED): ProcedureMeta[] {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return list;
  return list
    .map((m) => {
      const title = `${m.code} ${m.title}`.toLowerCase();
      let score = 0;
      for (const t of terms) {
        if (title.includes(t)) score += 5;
        else if (m.summary.toLowerCase().includes(t)) score += 2;
        else if (m.keywords.includes(t)) score += 1;
        else return null;
      }
      return { m, score };
    })
    .filter((x): x is { m: ProcedureMeta; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.m);
}
