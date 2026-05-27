import type { StrategySuggestion } from "@/lib/types";

function ivBadgeClass(cond: StrategySuggestion["ivCondition"]): string {
  if (cond === "cheap") return "iv-cheap";
  if (cond === "expensive") return "iv-expensive";
  if (cond === "elevated") return "iv-elevated";
  return "iv-fair";
}

export function StrategySuggestionsPanel({ items }: { items: StrategySuggestion[] }) {
  return (
    <div className="card-grid">
      {items.map((s, idx) => (
        <article key={`${s.ticker}-${s.name}-${idx}`} className="card">
          <div className="row-main">
            <strong>
              {s.name} ({s.ticker})
            </strong>
            <span className={`tag ${ivBadgeClass(s.ivCondition)}`}>{s.ivCondition}</span>
          </div>
          <div className="muted">Max profit: {s.maxProfit}</div>
          <div className="muted">Max loss: {s.maxLoss}</div>
          <div className="muted">Breakeven: {s.breakeven}</div>
          <div className="muted">Probability: {(s.probability * 100).toFixed(0)}%</div>
        </article>
      ))}
    </div>
  );
}

