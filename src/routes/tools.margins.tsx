import { createFileRoute, notFound } from "@tanstack/react-router";
import { loadBody } from "@/content/catalog";
import { SheetExtract } from "@/components/atlas/SheetExtract";

const SLUG = "sheet-007-excisional-biopsy-elliptical-excision";

export const Route = createFileRoute("/tools/margins")({
  loader: async () => {
    const body = await loadBody(SLUG);
    if (!body) throw notFound();
    return body;
  },
  head: () => ({
    meta: [
      { title: "Excision margins — GP Procedures Atlas" },
      { name: "description", content: "Standard oncological excision margins for skin lesions." },
      { property: "og:title", content: "Excision margins — GP Procedures Atlas" },
      { property: "og:description", content: "Standard oncological excision margins for skin lesions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
  notFoundComponent: () => <p className="p-10 text-center">Sheet not found.</p>,
  errorComponent: () => <p className="p-10 text-center">This page didn't load.</p>,
});

function Page() {
  const body = Route.useLoaderData();
  return <SheetExtract title="Excision margins" intro="Ellipse geometry and standard oncological margins, from Sheet 007." slug={SLUG} body={body} match={/margin|ellipse/i} />;
}
