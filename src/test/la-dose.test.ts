import { describe, expect, it } from "vitest";
import { maxLocalAnaesthetic } from "@/lib/la-dose";

describe("local anaesthetic maximum dose", () => {
  it("lignocaine plain is 3 mg/kg", () => {
    const r = maxLocalAnaesthetic("lignocaine", 50, false, 1);
    expect(r.maxMg).toBe(150);
    expect(r.maxMl).toBe(15);
  });
  it("lignocaine with adrenaline is 7 mg/kg", () => {
    expect(maxLocalAnaesthetic("lignocaine", 60, true, 1).maxMg).toBe(420);
  });
  it("bupivacaine plain is 2 mg/kg", () => {
    const r = maxLocalAnaesthetic("bupivacaine", 40, false, 0.5);
    expect(r.maxMg).toBe(80);
    expect(r.maxMl).toBe(16);
  });
  it("caps lignocaine plain at 200 mg and with adrenaline at 500 mg", () => {
    expect(maxLocalAnaesthetic("lignocaine", 100, false, 1)).toMatchObject({ maxMg: 200, capped: true });
    expect(maxLocalAnaesthetic("lignocaine", 100, true, 1)).toMatchObject({ maxMg: 500, capped: true });
  });
  it("caps bupivacaine plain at 150 mg", () => {
    expect(maxLocalAnaesthetic("bupivacaine", 100, false, 0.5).maxMg).toBe(150);
  });
});
