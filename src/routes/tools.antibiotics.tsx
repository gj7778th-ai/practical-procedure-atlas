import { createFileRoute, notFound } from "@tanstack/react-router";
import { loadBody } from "@/content/catalog";
import { SheetExtract } from "@/components/atlas/SheetExtract";

const SLUG = "sheet-009-antibiotic-prophylaxis-in-cutaneous-surgery";

export const Route = createFileRoute("/tools/antibiotics")({
  loader: async () => {
    const body = await loadBody(SLUG);
    if (!body) throw notFound();
    return body;
  },
  head: () => ({
    meta: [
      { title: "Antibiotic prophylaxis — GP Procedures Atlas" },
      { name: "description", content: "Antibiotic prophylaxis indications and regimens in cutaneous surgery." },
      { property: "og:title", content: "Antibiotic prophylaxis — GP Procedures Atlas" },
      { property: "og:description", content: "Antibiotic prophylaxis indications and regimens in cutaneous surgery." },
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
  return <SheetExtract title="Antibiotic prophylaxis" intro="When prophylaxis is indicated in skin surgery and which regimen to use, from Sheet 009." slug={SLUG} body={body}  />;
}
