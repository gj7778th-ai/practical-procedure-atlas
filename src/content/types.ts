export interface Card { q: string; a: string; h: string }
export interface PdfRef { file: string; page: number | null }
export interface ProcedureMeta {
  slug: string;
  code: string;
  num: number;
  title: string;
  section: string;
  kind: "sheet" | "notes" | "source";
  source: string;
  difficulty: string | null;
  summary: string;
  plates: string[];
  keywords: string;
  cards: Card[];
  hasChecklist: boolean;
  pdf?: PdfRef;
  sourcePdf?: PdfRef;
}
export interface ProcedureBody {
  sections: { heading: string; md: string }[];
  checklist: string[];
}
