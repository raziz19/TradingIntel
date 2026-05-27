import type { OptionsSnapshotRow } from "@/lib/types";

function signalClass(signal: OptionsSnapshotRow["signal"]): string {
  if (signal === "cheap") return "iv-cheap";
  if (signal === "expensive") return "iv-expensive";
  if (signal === "elevated") return "iv-elevated";
  return "iv-fair";
}

export function OptionsSnapshotTable({ rows }: { rows: OptionsSnapshotRow[] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Ticker</th>
            <th>Strike</th>
            <th>Type</th>
            <th>IV</th>
            <th>Signal</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, idx) => (
            <tr key={`${r.ticker}-${r.strike}-${r.type}-${idx}`}>
              <td>{r.ticker}</td>
              <td>{r.strike}</td>
              <td>{r.type}</td>
              <td>{r.iv.toFixed(1)}%</td>
              <td>
                <span className={`tag ${signalClass(r.signal)}`}>{r.signal}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

