import type { IVRankItem } from "@/lib/types";
import { ivBestBuysCallout, ivRankClass } from "@/lib/utils";

export function IVRankPanel({ items }: { items: IVRankItem[] }) {
  return (
    <div>
      {items.map((item) => (
        <div key={item.ticker} className="row">
          <div className="row-main">
            <strong>{item.ticker}</strong>
            <span className={`tag ${ivRankClass(item.ivRank)}`}>IVR {item.ivRank}</span>
          </div>
        </div>
      ))}
      <div className="row">
        <strong>{ivBestBuysCallout(items)}</strong>
      </div>
    </div>
  );
}

