import { srDotLeftPct } from "@/lib/utils";
import type { SRLevels } from "@/lib/types";

export function SRVisualizer({ levels }: { levels: SRLevels }) {
  const left = srDotLeftPct(levels.currentPrice, levels.s2, levels.r2);

  return (
    <div className="sr">
      <div className="row">
        <div className="row-main">
          <strong>{levels.symbol}</strong>
          <span className="muted">{levels.currentPrice.toFixed(2)}</span>
        </div>
        <div className="muted">
          S2 {levels.s2} / S1 {levels.s1} / R1 {levels.r1} / R2 {levels.r2}
        </div>
      </div>
      <div className="sr-bar" aria-label="Support resistance range">
        <span className="sr-dot" style={{ left: `calc(${left}% - 5px)` }} />
      </div>
    </div>
  );
}

