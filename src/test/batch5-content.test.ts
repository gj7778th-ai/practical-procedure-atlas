import { describe, expect, it } from "vitest";
import catalog from "@/content/catalog.json";
import type { ProcedureBody } from "@/content/types";

const bodies = import.meta.glob<ProcedureBody>("../content/procedures/det-*.json", { eager: true, import: "default" });
const expected = [
  ["det-014-plaster-splints-casts", "orthopaedics"],
  ["det-015-intercostal-chest-drain", "emergency"],
  ["det-016-needle-decompression-tension-pneumothorax", "emergency"],
  ["det-017-emergency-cricothyroidotomy", "emergency"],
  ["det-018-urinary-catheterisation", "surgery-gp"],
  ["det-019-nasogastric-orogastric-tube", "emergency"],
] as const;

describe("Batch 5 integration", () => {
  it.each(expected)("registers %s once in %s with a body and checklist", (slug, section) => {
    const entries = catalog.filter((entry) => entry.slug === slug);
    expect(entries).toHaveLength(1);
    expect(entries[0]?.section).toBe(section);
    const body = bodies[`../content/procedures/${slug}.json`];
    expect(body).toBeDefined();
    expect(body?.checklist.length).toBeGreaterThan(0);
    expect(body?.sections.length).toBeGreaterThan(5);
  });

  it("resolves each chapter illustration to a unique stored asset", () => {
    const assets = new Set<string>();
    for (const [slug] of expected) {
      const body = bodies[`../content/procedures/${slug}.json`];
      const text = body?.sections.map((section) => section.md).join("\n") ?? "";
      const image = text.match(/!\[[^\]]*\]\(([^)]+)\)/)?.[1];
      expect(image).toMatch(/^\/__l5e\/assets-v1\//);
      if (image) assets.add(image);
      expect(text).not.toMatch(/South Africa|HPCSA|Department of Health|SAFPM/i);
    }
    expect(assets.size).toBe(6);
  });
});