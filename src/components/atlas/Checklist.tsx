import { useLocalStore } from "@/hooks/use-local-store";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const NONE: number[] = [];
export function Checklist({ slug, items }: { slug: string; items: string[] }) {
  const [done, setDone] = useLocalStore<number[]>(`atlas.check.${slug}`, NONE);
  const pct = items.length ? Math.round((done.length / items.length) * 100) : 0;
  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-card">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg">Operative checklist</h2>
        <Button variant="ghost" size="sm" onClick={() => setDone([])} disabled={!done.length}>Reset</Button>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">{done.length} of {items.length} done</p>
      <Progress value={pct} className="mt-2 h-1.5" />
      <ul className="mt-3 space-y-2">
        {items.map((it, i) => (
          <li key={i}>
            <label className="flex cursor-pointer items-start gap-2.5 text-sm">
              <Checkbox
                className="mt-0.5"
                checked={done.includes(i)}
                onCheckedChange={(c) => setDone((d) => (c ? [...d, i] : d.filter((x) => x !== i)))}
              />
              <span className={done.includes(i) ? "text-muted-foreground line-through" : ""}>{it}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
