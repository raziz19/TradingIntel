import type { MovementAlert } from "@/lib/types";

function severityClass(sev: MovementAlert["severity"]): string {
  if (sev === "high") return "sev-high";
  if (sev === "medium") return "sev-med";
  return "sev-low";
}

export function MovementAlertsPanel({ alerts }: { alerts: MovementAlert[] }) {
  return (
    <div>
      {alerts.map((a, idx) => (
        <div key={`${a.ticker}-${a.type}-${idx}`} className={`row ${severityClass(a.severity)}`}>
          <div className="row-main">
            <strong>{a.ticker}</strong>
            <span className="muted">[{a.type}]</span>
          </div>
          <div className="muted">{a.detail}</div>
        </div>
      ))}
    </div>
  );
}

