import { Link } from "@tanstack/react-router";
import type { ProcedureMeta } from "@/content/types";
import { sectionById } from "@/content/sections";

export const toneBg: Record<string, string> = {
  "sec-1": "bg-sec-1", "sec-2": "bg-sec-2", "sec-3": "bg-sec-3", "sec-4": "bg-sec-4", "sec-5": "bg-sec-5", "sec-6": "bg-sec-6",
};

const KIND: Record<string, string> = { sheet: "Full sheet", notes: "Revision notes", source: "Source pages" };

export function ProcedureCard({ p }: { p: ProcedureMeta }) {
  const sec = sectionById(p.section);
  return (
    <Link
      to="/procedures/$slug"
      params={{ slug: p.slug }}
      className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card p-4 pl-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40"
    >
      <span className={`absolute inset-y-0 left-0 w-1 ${toneBg[sec?.tone ?? "sec-1"]}`} />
      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="font-mono">{p.code}</span>
        <span className="rounded-full bg-muted px-2 py-0.5">{KIND[p.kind]}</span>
      </div>
      <h3 className="mt-1.5 font-display text-lg leading-snug text-foreground group-hover:text-primary">{p.title}</h3>
      {p.summary && <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{p.summary}</p>}
      {p.difficulty && <p className="mt-auto pt-3 text-xs font-medium text-primary">{p.difficulty}</p>}
    </Link>
  );
}
