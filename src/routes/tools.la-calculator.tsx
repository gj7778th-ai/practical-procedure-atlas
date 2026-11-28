import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { LA_LIMITS, maxLocalAnaesthetic, type Agent } from "@/lib/la-dose";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/tools/la-calculator")({
  head: () => ({
    meta: [
      { title: "Local anaesthetic dose calculator — GP Procedures Atlas" },
      { name: "description", content: "Maximum safe dose of lignocaine and bupivacaine, with or without adrenaline, by body weight." },
      { property: "og:title", content: "Local anaesthetic dose calculator" },
      { property: "og:description", content: "Maximum safe local anaesthetic dose by weight." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Calc,
});

function Calc() {
  const [agent, setAgent] = useState<Agent>("lignocaine");
  const [weight, setWeight] = useState("70");
  const [adr, setAdr] = useState(true);
  const [strength, setStrength] = useState(1);
  const lim = LA_LIMITS[agent];
  const strengths = lim.strengths;
  const s = strengths.includes(strength) ? strength : (strengths[0] ?? 1);
  const r = maxLocalAnaesthetic(agent, parseFloat(weight), adr, s);
  const rule = adr ? lim.adrenaline : lim.plain;

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <Link to="/tools" className="text-sm text-muted-foreground hover:text-primary">← Tools</Link>
      <h1 className="mt-2 text-3xl">Local anaesthetic dose calculator</h1>
      <p className="mt-1 text-muted-foreground">Limits from Sheet 003 of your skin surgery handbook. Always check against current local guidance.</p>

      <div className="mt-6 grid gap-5 rounded-xl border border-border bg-card p-5 shadow-card sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Agent</Label>
          <div className="flex gap-2">
            {(Object.keys(LA_LIMITS) as Agent[]).map((a) => (
              <button key={a} type="button" onClick={() => setAgent(a)}
                className={`flex-1 rounded-lg border px-3 py-2 text-sm ${agent === a ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-muted"}`}>
                {LA_LIMITS[a].label.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="weight">Patient weight (kg)</Label>
          <Input id="weight" inputMode="decimal" value={weight} onChange={(e) => setWeight(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label>Solution strength</Label>
          <div className="flex gap-2">
            {strengths.map((x) => (
              <button key={x} type="button" onClick={() => setStrength(x)}
                className={`flex-1 rounded-lg border px-3 py-2 text-sm ${s === x ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-muted"}`}>
                {x}% <span className="opacity-70">({x * 10} mg/mL)</span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 rounded-lg bg-muted px-3 py-2">
          <Label htmlFor="adr">With adrenaline</Label>
          <Switch id="adr" checked={adr} onCheckedChange={setAdr} />
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-hero p-5 text-primary-foreground shadow-card">
          <p className="text-sm text-primary-foreground/75">Maximum dose</p>
          <p className="mt-1 font-display text-4xl" data-testid="max-mg">{r.maxMg} mg</p>
        </div>
        <div className="rounded-xl bg-hero p-5 text-primary-foreground shadow-card">
          <p className="text-sm text-primary-foreground/75">Maximum volume of {s}%</p>
          <p className="mt-1 font-display text-4xl" data-testid="max-ml">{r.maxMl} mL</p>
        </div>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        Rule: {rule.mgPerKg} mg/kg, absolute maximum {rule.capMg} mg{r.capped ? " — capped at the absolute maximum." : "."}
        {" "}Watch for early toxicity (perioral numbness, metallic taste, tinnitus); treat LAST with 20% lipid emulsion.
      </p>
    </main>
  );
}
