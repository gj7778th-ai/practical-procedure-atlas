import { Bookmark, BookmarkCheck } from "lucide-react";
import { useBookmarks } from "@/hooks/use-local-store";
import { Button } from "@/components/ui/button";

export function BookmarkButton({ slug }: { slug: string }) {
  const [marks, setMarks] = useBookmarks();
  const on = marks.includes(slug);
  return (
    <Button
      variant={on ? "default" : "outline"}
      size="sm"
      onClick={() => setMarks((m) => (m.includes(slug) ? m.filter((x) => x !== slug) : [slug, ...m]))}
    >
      {on ? <BookmarkCheck className="size-4" /> : <Bookmark className="size-4" />}
      {on ? "Saved" : "Save"}
    </Button>
  );
}
