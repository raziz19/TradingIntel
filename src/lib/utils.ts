export function fmtPct(value: number): string {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

export function changeClass(changePct: number): string {
  if (changePct >= 1.0) return "chg-strong-up";
  if (changePct > 0) return "chg-up";
  if (changePct <= -1.0) return "chg-strong-down";
  if (changePct < 0) return "chg-down";
  return "chg-flat";
}

export function proximityLabel(price: number, support: number, resistance: number): "Near support" | "Near resistance" | "Mid range" {
  const supportDistance = Math.abs((price - support) / support) * 100;
  const resistanceDistance = Math.abs((resistance - price) / resistance) * 100;
  if (supportDistance <= 1.2) return "Near support";
  if (resistanceDistance <= 1.2) return "Near resistance";
  return "Mid range";
}

export function proximityClass(label: ReturnType<typeof proximityLabel>): string {
  if (label === "Near support") return "zone-support";
  if (label === "Near resistance") return "zone-resistance";
  return "zone-mid";
}

export function stableRand01(seed: string): number {
  // Deterministic 0..1 from string (for mock “live” changes that don’t flicker per render)
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 10_000) / 10_000;
}

export function mockChangePctForTicker(ticker: string): number {
  const r = stableRand01(ticker);
  // Range ~ [-2.2, +2.2], slightly centered near 0
  return (r - 0.5) * 4.4;
}

export function rowHeatClass(changePct: number): string {
  if (changePct >= 1.0) return "heat-up-strong";
  if (changePct > 0.2) return "heat-up";
  if (changePct <= -1.0) return "heat-down-strong";
  if (changePct < -0.2) return "heat-down";
  return "heat-flat";
}

export function sentimentClass(bullishPct: number): string {
  if (bullishPct >= 65) return "sent-bull";
  if (bullishPct <= 35) return "sent-bear";
  return "sent-neutral";
}

export function ivRankClass(ivRank: number): string {
  if (ivRank <= 35) return "iv-cheap";
  if (ivRank >= 65) return "iv-expensive";
  return "iv-fair";
}

export function ivBestBuysCallout(items: Array<{ ticker: string; ivRank: number }>): string {
  const cheap = items.filter((x) => x.ivRank <= 35).map((x) => x.ticker);
  if (cheap.length === 0) return "No obvious cheap IV names right now.";
  return `Best buys now: ${cheap.join(", ")}`;
}

export function srDotLeftPct(currentPrice: number, s2: number, r2: number): number {
  const range = r2 - s2;
  if (range <= 0) return 50;
  const clamped = Math.min(Math.max(currentPrice, s2), r2);
  return ((clamped - s2) / range) * 100;
}
