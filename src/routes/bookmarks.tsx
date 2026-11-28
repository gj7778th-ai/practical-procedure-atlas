import { createFileRoute, Link } from "@tanstack/react-router";
import { getMeta } from "@/content/catalog";
import { useBookmarks } from "@/hooks/use-local-store";
import { ProcedureCard } from "@/components/atlas/ProcedureCard";

export const Route = createFileRoute("/bookmarks")({
  head: () => ({
    meta: [
      { title: "Saved procedures — GP Procedures Atlas" },
      { name: "description", content: "Procedures you have saved on this device." },
      { property: "og:title", content: "Saved procedures — GP Procedures Atlas" },
      { property: "og:description", content: "Procedures you have saved on this device." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Saved,
});

function Saved() {
  const [marks] = useBookmarks();
  const items = marks.map(getMeta).filter((m) => m !== undefined);
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl">Saved procedures</h1>
      <p className="mt-1 text-muted-foreground">Kept on this device.</p>
      {items.length === 0 ? (
        <p className="mt-8 text-muted-foreground">Nothing saved yet. Open any procedure and tap <span className="font-medium">Save</span>. <Link to="/procedures" className="text-primary underline">Browse the library</Link></p>
      ) : (
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{items.map((p) => <ProcedureCard key={p.slug} p={p} />)}</div>
      )}
    </main>
  );
}
