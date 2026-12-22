import { describe, expect, it } from "vitest";
import catalog from "@/content/catalog.json";
import { SECTIONS } from "@/content/sections";
import type { ProcedureBody } from "@/content/types";

const bodies = import.meta.glob<ProcedureBody>("../content/procedures/atlas-*.json", { eager: true, import: "default" });
const additions = [
  ["atlas-aesthetic-radiofrequency-skin-treatments", "aesthetics"],
  ["atlas-infant-lingual-frenotomy-tongue-tie", "paediatrics"],
  ["atlas-penile-frenulotomy-frenuloplasty", "surgery-gp"],
] as const;

describe("Focused Atlas chapter integration", () => {
  it.each(additions)("makes %s discoverable in %s with its teaching body", (slug, section) => {
    const matches = catalog.filter((entry) => entry.slug === slug);
    expect(matches).toHaveLength(1);
    expect(matches[0]?.section).toBe(section);
    expect(SECTIONS.some((entry) => entry.id === section)).toBe(true);
    const body = bodies[`../content/procedures/${slug}.json`];
    expect(body?.sections.length).toBeGreaterThanOrEqual(6);
    expect(body?.checklist.length).toBeGreaterThanOrEqual(5);
    expect(matches[0]?.hasChecklist).toBe(true);
  });

  it("resolves related procedure links in all focused teaching", () => {
    const slugs = new Set(catalog.map((entry) => entry.slug));
    const focused = [...additions.map(([slug]) => slug),
      "atlas-electrosurgery-radiosurgery-hyfrecator-vs-surgitron",
      "atlas-circumcision-children-adults",
      "atlas-paediatric-circumcision-techniques-plastibell-gomco-clamp",
    ];
    for (const slug of focused) {
      const body = bodies[`../content/procedures/${slug}.json`];
      expect(body).toBeDefined();
      for (const section of body?.sections ?? []) {
        for (const match of section.md.matchAll(/\]\(\/procedures\/([^)#]+)\)/g)) {
          expect(slugs.has(match[1] ?? "")).toBe(true);
        }
      }
    }
  });
});
