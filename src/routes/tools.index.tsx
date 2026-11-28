import { createFileRoute, Link } from "@tanstack/react-router";
import { Syringe, Scissors, ShieldPlus } from "lucide-react";

export const Route = createFileRoute("/tools/")({
  head: () => ({
    meta: [
      { title: "Quick tools — GP Procedures Atlas" },
      { name: "description", content: "Local anaesthetic dose calculator, excision margins and antibiotic prophylaxis guide." },
      { property: "og:title", content: "Quick tools — GP Procedures Atlas" },
      { property: "og:description", content: "Bedside tools for skin surgery." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl">Quick tools</h1>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          { to: "/tools/la-calculator" as const, icon: Syringe, t: "Local anaesthetic dose", d: "Maximum safe dose in mg and mL by weight." },
          { to: "/tools/margins" as const, icon: Scissors, t: "Excision margins", d: "Standard oncological margins by lesion." },
          { to: "/tools/antibiotics" as const, icon: ShieldPlus, t: "Antibiotic prophylaxis", d: "Indications and regimens in skin surgery." },
        ].map((x) => (
          <Link key={x.to} to={x.to} className="rounded-xl border border-border bg-card p-5 shadow-card hover:border-primary/40">
            <x.icon className="size-6 text-primary" />
            <h2 className="mt-3 text-lg">{x.t}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{x.d}</p>
          </Link>
        ))}
      </div>
    </main>
  ),
});
