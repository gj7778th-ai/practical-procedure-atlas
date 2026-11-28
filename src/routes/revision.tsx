import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Shuffle, RotateCcw } from "lucide-react";
import { SORTED } from "@/content/catalog";
import { SECTIONS } from "@/content/sections";
import type { Card } from "@/content/types";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/revision")({
  head: () => ({
    meta: [
      { title: "Revision — GP Procedures Atlas" },
      { name: "description", content: "Flashcards and quick quizzes drawn from the procedure sheets." },
      { property: "og:title", content: "Revision — GP Procedures Atlas" },
      { property: "og:description", content: "Flashcards and quizzes for skin surgery and GP procedures." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Revision,
});

type Item = Card & { slug: string; title: string };

// deterministic shuffle so server and client agree; reshuffled on demand
function shuffle<T>(arr: T[], seed: number) {
  const a = [...arr];
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

function Revision() {
  const [section, setSection] = useState("");
  const [mode, setMode] = useState<"cards" | "quiz">("cards");
  const [seed, setSeed] = useState(1);
  const pool = useMemo<Item[]>(
    () => SORTED.filter((p) => !section || p.section === section).flatMap((p) => p.cards.map((c) => ({ ...c, slug: p.slug, title: p.title }))),
    [section],
  );
  const deck = useMemo(() => shuffle(pool, seed), [pool, seed]);
  const sectionsWithCards = SECTIONS.filter((s) => SORTED.some((p) => p.section === s.id && p.cards.length));

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-3xl">Revision</h1>
      <p className="mt-1 text-muted-foreground">{pool.length} key points drawn from your sheets.</p>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <select value={section} onChange={(e) => setSection(e.target.value)} aria-label="Section"
          className="rounded-lg border border-border bg-card px-3 py-2 text-sm">
          <option value="">All sections</option>
          {sectionsWithCards.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
        <div className="flex rounded-lg border border-border bg-card p-0.5 text-sm">
          {(["cards", "quiz"] as const).map((m) => (
            <button key={m} type="button" onClick={() => setMode(m)}
              className={`rounded-md px-3 py-1.5 ${mode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
              {m === "cards" ? "Flashcards" : "Quiz"}
            </button>
          ))}
        </div>
        <Button variant="outline" size="sm" onClick={() => setSeed((s) => s + 7)}><Shuffle className="size-4" /> Shuffle</Button>
      </div>
      {deck.length === 0 ? (
        <p className="mt-10 text-muted-foreground">No revision points in this section yet.</p>
      ) : mode === "cards" ? (
        <Flashcards key={`${section}-${seed}`} deck={deck} />
      ) : (
        <Quiz key={`${section}-${seed}`} deck={deck} pool={pool} seed={seed} />
      )}
    </main>
  );
}

function Flashcards({ deck }: { deck: Item[] }) {
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const c = deck[i % deck.length]!;
  return (
    <div className="mt-6">
      <button type="button" onClick={() => setShow((s) => !s)}
        className="block min-h-64 w-full rounded-2xl border border-border bg-card p-8 text-left shadow-card">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{c.title} · {c.h}</p>
        <p className="mt-4 font-display text-2xl">{c.q}</p>
        {show ? <p className="mt-5 border-t border-border pt-4 text-foreground/90">{c.a}</p> : <p className="mt-6 text-sm text-primary">Tap to reveal</p>}
      </button>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{(i % deck.length) + 1} / {deck.length}</span>
        <div className="flex gap-2">
          <Link to="/procedures/$slug" params={{ slug: c.slug }} className="self-center text-sm text-primary underline">Open sheet</Link>
          <Button onClick={() => { setI((x) => x + 1); setShow(false); }}>Next card</Button>
        </div>
      </div>
    </div>
  );
}

function Quiz({ deck, pool, seed }: { deck: Item[]; pool: Item[]; seed: number }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const total = Math.min(10, deck.length);
  const done = i >= total;
  const c = deck[i];
  const options = useMemo(() => {
    if (!c) return [];
    const wrong = shuffle(pool.filter((p) => p.a !== c.a), seed + i).slice(0, 3).map((p) => p.a);
    return shuffle([c.a, ...wrong], seed * 3 + i);
  }, [c, pool, seed, i]);

  if (done || !c)
    return (
      <div className="mt-6 rounded-2xl border border-border bg-card p-8 text-center shadow-card">
        <p className="font-display text-3xl">{score} / {total}</p>
        <Button className="mt-4" onClick={() => { setI(0); setScore(0); setPicked(null); }}><RotateCcw className="size-4" /> Try again</Button>
      </div>
    );
  return (
    <div className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-card">
      <p className="text-xs uppercase tracking-wider text-muted-foreground">Question {i + 1} of {total} · {c.title}</p>
      <p className="mt-3 font-display text-2xl">{c.q}</p>
      <div className="mt-4 space-y-2">
        {options.map((o) => {
          const state = picked ? (o === c.a ? "border-sec-2 bg-sec-2/10" : o === picked ? "border-destructive bg-destructive/10" : "opacity-60") : "hover:border-primary/50";
          return (
            <button key={o} type="button" disabled={!!picked}
              onClick={() => { setPicked(o); if (o === c.a) setScore((s) => s + 1); }}
              className={`block w-full rounded-lg border border-border p-3 text-left text-sm ${state}`}>
              {o}
            </button>
          );
        })}
      </div>
      {picked && <Button className="mt-4" onClick={() => { setI((x) => x + 1); setPicked(null); }}>Next</Button>}
    </div>
  );
}
