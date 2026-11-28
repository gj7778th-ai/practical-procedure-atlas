import { createFileRoute, Link } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { Search } from "lucide-react";
import { SECTIONS, sectionById } from "@/content/sections";
import { SORTED, searchCatalog } from "@/content/catalog";
import { ProcedureCard } from "@/components/atlas/ProcedureCard";

const schema = z.object({
  q: fallback(z.string(), "").default(""),
  section: fallback(z.string(), "").default(""),
  kind: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/procedures/")({
  validateSearch: zodValidator(schema),
  head: () => ({
    meta: [
      { title: "Procedure library — GP Procedures Atlas" },
      { name: "description", content: "Browse and search every skin surgery and practical procedure sheet." },
      { property: "og:title", content: "Procedure library — GP Procedures Atlas" },
      { property: "og:description", content: "Browse and search every skin surgery and practical procedure sheet." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Library,
});

const KINDS = [
  { id: "", label: "All" },
  { id: "sheet", label: "Full sheets" },
  { id: "notes", label: "Revision notes" },
  { id: "source", label: "Source pages" },
];

function Library() {
  const { q, section, kind } = Route.useSearch();
  const navigate = Route.useNavigate();
  let list = SORTED;
  if (section) list = list.filter((p) => p.section === section);
  if (kind) list = list.filter((p) => p.kind === kind);
  list = searchCatalog(q, list);
  const sec = sectionById(section);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl">{sec ? sec.label : "Procedure library"}</h1>
      <p className="mt-1 text-muted-foreground">{sec ? sec.blurb : "All skin surgery sheets and practical procedures."}</p>

      <div className="mt-6 flex items-center gap-2 rounded-xl border border-border bg-card px-3 shadow-card">
        <Search className="size-4 shrink-0 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => navigate({ to: ".", search: (p) => ({ ...p, q: e.target.value }), replace: true })}
          placeholder="Search titles, steps and keywords"
          aria-label="Search procedures"
          className="min-w-0 flex-1 bg-transparent py-3 outline-hidden"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Link to="." search={(p) => ({ ...p, section: "" })} className={chip(!section)}>All sections</Link>
        {SECTIONS.map((s) => (
          <Link key={s.id} to="." search={(p) => ({ ...p, section: s.id })} className={chip(section === s.id)}>{s.label}</Link>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {KINDS.map((k) => (
          <Link key={k.id} to="." search={(p) => ({ ...p, kind: k.id })} className={chip(kind === k.id, true)}>{k.label}</Link>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted-foreground">{list.length} procedures</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => <ProcedureCard key={p.slug} p={p} />)}
      </div>
      {list.length === 0 && <p className="mt-10 text-center text-muted-foreground">No procedures match that search.</p>}
    </main>
  );
}

function chip(active: boolean, small = false) {
  return `rounded-full border px-3 ${small ? "py-0.5 text-xs" : "py-1 text-sm"} transition-colors ${
    active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"
  }`;
}
