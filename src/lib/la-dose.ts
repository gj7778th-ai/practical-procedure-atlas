// Maximum local anaesthetic doses, from Sheet 003 of the Skin Surgery Master Handbook.
export type Agent = "lignocaine" | "bupivacaine";

export const LA_LIMITS: Record<Agent, { plain: { mgPerKg: number; capMg: number }; adrenaline: { mgPerKg: number; capMg: number }; label: string; strengths: number[] }> = {
  lignocaine: { label: "Lignocaine (lidocaine)", plain: { mgPerKg: 3, capMg: 200 }, adrenaline: { mgPerKg: 7, capMg: 500 }, strengths: [0.5, 1, 2] },
  bupivacaine: { label: "Bupivacaine", plain: { mgPerKg: 2, capMg: 150 }, adrenaline: { mgPerKg: 2.5, capMg: 200 }, strengths: [0.25, 0.5] },
};

export interface DoseResult {
  maxMg: number;
  maxMl: number;
  capped: boolean;
  mgPerMl: number;
}

/** strengthPercent: e.g. 1 for a 1% solution (10 mg/mL). */
export function maxLocalAnaesthetic(agent: Agent, weightKg: number, withAdrenaline: boolean, strengthPercent: number): DoseResult {
  const limit = LA_LIMITS[agent][withAdrenaline ? "adrenaline" : "plain"];
  const w = Number.isFinite(weightKg) && weightKg > 0 ? weightKg : 0;
  const byWeight = limit.mgPerKg * w;
  const maxMg = Math.min(byWeight, limit.capMg);
  const mgPerMl = strengthPercent * 10;
  return {
    maxMg: Math.round(maxMg * 10) / 10,
    maxMl: mgPerMl > 0 ? Math.round((maxMg / mgPerMl) * 10) / 10 : 0,
    capped: byWeight > limit.capMg,
    mgPerMl,
  };
}
