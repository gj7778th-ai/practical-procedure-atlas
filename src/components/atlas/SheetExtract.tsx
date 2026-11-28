import { Link } from "@tanstack/react-router";
import type { ProcedureBody } from "@/content/types";
import { Markdown } from "./Markdown";

export function SheetExtract({ title, intro, slug, body, match }: { title: string; intro: string; slug: string; body: ProcedureBody; match?: RegExp }) {
  const secs = match ? body.sections.filter((s) => match.test(s.heading)) : body.sections;
  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <Link to="/tools" className="text-sm text-muted-foreground hover:text-primary">← Tools</Link>
      <h1 className="mt-2 text-3xl">{title}</h1>
      <p className="mt-1 text-muted-foreground">{intro}</p>
      <div className="mt-6 space-y-4">
        {secs.map((s, i) => (
          <section key={i} className="rounded-xl border border-border bg-card p-5 shadow-card">
            <h2 className="text-xl text-primary">{s.heading}</h2>
            <div className="mt-2"><Markdown>{s.md}</Markdown></div>
          </section>
        ))}
      </div>
      <Link to="/procedures/$slug" params={{ slug }} className="mt-6 inline-block text-sm text-primary underline">Open the full sheet</Link>
    </main>
  );
}
