import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Syringe, Scissors, BookOpenCheck, Calculator } from "lucide-react";
import { SECTIONS } from "@/content/sections";
import { CATALOG, getMeta, PLATES } from "@/content/catalog";
import { toneBg } from "@/components/atlas/ProcedureCard";
import { useRecent } from "@/hooks/use-local-store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GP Procedures Atlas — skin surgery & practical procedures" },
      { name: "description", content: "Search flaps, excisions, local anaesthesia and practical GP procedures with checklists, tools and revision cards." },
      { property: "og:title", content: "GP Procedures Atlas" },
      { property: "og:description", content: "Skin surgery and practical procedures for general and family practice." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const [recent] = useRecent();
  const count = (id: string) => CATALOG.filter((c) => c.section === id).length;
  const plate = PLATES["04"];

  return (
    <main>
      <section className="bg-hero text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-primary-foreground/70">General & family practice</p>
            <h1 className="mt-3 text-4xl leading-tight md:text-5xl">Skin surgery & practical procedures, at the bedside.</h1>
            <p className="mt-4 max-w-xl text-primary-foreground/80">
              {CATALOG.length} procedure sheets — flaps, excisions, anaesthesia, ENT, paediatric and adult skills — with checklists, dose tools and revision cards.
            </p>
            <form
              className="mt-6 flex max-w-xl items-center gap-2 rounded-xl bg-card p-1.5 shadow-card"
              onSubmit={(e) => { e.preventDefault(); navigate({ to: "/procedures", search: { q } }); }}
            >
              <Search className="ml-2 size-4 shrink-0 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search e.g. rhomboid, epistaxis, lignocaine"
                aria-label="Search procedures"
                className="min-w-0 flex-1 bg-transparent px-1 py-2 text-foreground outline-hidden placeholder:text-muted-foreground"
              />
              <button type="submit" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Search</button>
            </form>
          </div>
          {plate && (
            <figure className="overflow-hidden rounded-2xl bg-card p-2 shadow-card">
              <img src={plate.url} alt={plate.title} className="aspect-[4/3] w-full rounded-xl object-contain" fetchPriority="high" />
              <figcaption className="px-2 py-1.5 text-xs text-muted-foreground">{plate.title}</figcaption>
            </figure>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { to: "/tools/la-calculator" as const, icon: Syringe, t: "LA dose calculator", d: "Max safe dose by weight" },
            { to: "/tools/margins" as const, icon: Scissors, t: "Excision margins", d: "Oncological margins table" },
            { to: "/tools/antibiotics" as const, icon: Calculator, t: "Antibiotic prophylaxis", d: "When and what to give" },
            { to: "/revision" as const, icon: BookOpenCheck, t: "Revision mode", d: "Flashcards and quizzes" },
          ].map((x) => (
            <Link key={x.to} to={x.to} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-card hover:border-primary/40">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary"><x.icon className="size-5" /></span>
              <span className="min-w-0"><span className="block font-medium">{x.t}</span><span className="block text-sm text-muted-foreground">{x.d}</span></span>
            </Link>
          ))}
        </div>
      </section>

      {recent.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-4">
          <h2 className="text-xl">Recently viewed</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {recent.slice(0, 8).map((s) => {
              const m = getMeta(s);
              return m ? (
                <Link key={s} to="/procedures/$slug" params={{ slug: s }} className="rounded-full border border-border bg-card px-3 py-1 text-sm hover:border-primary/40">
                  {m.title}
                </Link>
              ) : null;
            })}
          </div>
        </section>
      )}

      {(["skin", "procedures"] as const).map((g) => (
        <section key={g} className="mx-auto max-w-6xl px-4 py-6">
          <h2 className="text-2xl">{g === "skin" ? "Skin surgery" : "Practical procedures"}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SECTIONS.filter((s) => s.group === g).map((s) => (
              <Link
                key={s.id}
                to="/procedures"
                search={{ section: s.id }}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5"
              >
                <span className={`absolute inset-x-0 top-0 h-1 ${toneBg[s.tone]}`} />
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-lg group-hover:text-primary">{s.label}</h3>
                  <span className="shrink-0 text-xs text-muted-foreground">{count(s.id)}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{s.blurb}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
