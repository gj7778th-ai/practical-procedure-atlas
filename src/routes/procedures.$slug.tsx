import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowLeft, FileText } from "lucide-react";
import { getMeta, loadBody, PLATES, SOURCE_FILES } from "@/content/catalog";
import { sectionById } from "@/content/sections";
import { Markdown } from "@/components/atlas/Markdown";
import { Checklist } from "@/components/atlas/Checklist";
import { BookmarkButton } from "@/components/atlas/BookmarkButton";
import { useRecent } from "@/hooks/use-local-store";
import type { PdfRef } from "@/content/types";

export const Route = createFileRoute("/procedures/$slug")({
  loader: async ({ params }) => {
    const meta = getMeta(params.slug);
    const body = meta ? await loadBody(params.slug) : null;
    if (!meta || !body) throw notFound();
    return { meta, body };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.meta.code} — ${loaderData.meta.title} | GP Procedures Atlas` : "Procedure | GP Procedures Atlas";
    const desc = loaderData?.meta.summary || "Procedure sheet from the GP Procedures Atlas.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: ProcedurePage,
  notFoundComponent: () => (
    <main className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl">Procedure not found</h1>
      <Link to="/procedures" className="mt-4 inline-block text-primary underline">Back to the library</Link>
    </main>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <main className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl">This sheet didn't load</h1>
      <p className="mt-2 text-muted-foreground">{error instanceof Error ? error.message : "Please try again."}</p>
    </main>
  ),
});

function pdfHref(ref: PdfRef) {
  const f = SOURCE_FILES[ref.file];
  return f ? `${f.url}${ref.page ? `#page=${ref.page}` : ""}` : null;
}

function ProcedurePage() {
  const { meta, body } = Route.useLoaderData();
  const sec = sectionById(meta.section);
  const [, setRecent] = useRecent();
  useEffect(() => {
    setRecent((r) => [meta.slug, ...r.filter((s) => s !== meta.slug)].slice(0, 12));
  }, [meta.slug, setRecent]);

  const refs = [meta.pdf, meta.sourcePdf].filter((r): r is PdfRef => !!r);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <Link to="/procedures" search={{ section: meta.section }} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="size-4" /> {sec?.label ?? "Library"}
      </Link>
      <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <p className="font-mono text-sm text-primary">{meta.code}</p>
          <h1 className="mt-1 text-3xl leading-tight md:text-4xl">{meta.title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {meta.source}{meta.difficulty ? ` · ${meta.difficulty}` : ""}
          </p>
        </div>
        <BookmarkButton slug={meta.slug} />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <article className="min-w-0 space-y-4">
          {meta.plates.map((id) => {
            const p = PLATES[id];
            return p ? (
              <figure key={id} className="overflow-hidden rounded-xl border border-border bg-card p-2 shadow-card">
                <img src={p.url} alt={p.title} loading="lazy" className="w-full rounded-lg" />
                <figcaption className="px-2 py-1.5 text-xs text-muted-foreground">{p.title}</figcaption>
              </figure>
            ) : null;
          })}
          {body.sections.map((s, i) => (
            <section key={i} id={`s-${i}`} className="scroll-mt-20 rounded-xl border border-border bg-card p-5 shadow-card">
              <h2 className="text-xl text-primary">{s.heading}</h2>
              <div className="mt-2"><Markdown>{s.md}</Markdown></div>
            </section>
          ))}
        </article>

        <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          {body.checklist.length > 0 && <Checklist slug={meta.slug} items={body.checklist} />}
          {refs.length > 0 && (
            <div className="rounded-xl border border-border bg-card p-4 shadow-card">
              <h2 className="text-lg">Original material</h2>
              <ul className="mt-2 space-y-2 text-sm">
                {refs.map((r, i) => {
                  const href = pdfHref(r);
                  return href ? (
                    <li key={i}>
                      <a href={href} target="_blank" rel="noreferrer" className="flex items-start gap-2 text-primary hover:underline">
                        <FileText className="mt-0.5 size-4 shrink-0" />
                        <span>{SOURCE_FILES[r.file]?.title}{r.page ? ` (from page ${r.page})` : ""}</span>
                      </a>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
          )}
          {body.sections.length > 2 && (
            <nav className="hidden rounded-xl border border-border bg-card p-4 shadow-card lg:block">
              <h2 className="text-lg">On this page</h2>
              <ol className="mt-2 max-h-[50vh] space-y-1 overflow-auto text-sm">
                {body.sections.map((s, i) => (
                  <li key={i}><a href={`#s-${i}`} className="text-muted-foreground hover:text-primary">{s.heading}</a></li>
                ))}
              </ol>
            </nav>
          )}
        </aside>
      </div>
    </main>
  );
}
