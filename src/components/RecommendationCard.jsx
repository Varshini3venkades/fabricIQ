import { RECOMMENDATIONS } from "../mockData";

const STATUS_STYLE = {
  Accepted: "bg-accept/10 text-accept",
  Rejected: "bg-reject/10 text-reject",
  "Needs Repair": "bg-warn/10 text-warn",
};

export function StatusBadge({ status }) {
  return (
    <span className={`text-xs font-display font-bold uppercase tracking-wide px-3 py-1 rounded-full ${STATUS_STYLE[status] || STATUS_STYLE.Accepted}`}>
      {status}
    </span>
  );
}

export default function RecommendationCard({ defects = [] }) {
  if (defects.length === 0) {
    return (
      <div className="rounded-xl2 border border-accept/20 bg-accept/5 px-4 py-3">
        <p className="text-sm font-display font-semibold text-accept">No action needed</p>
        <p className="text-xs text-ink-500 mt-0.5">Fabric meets quality thresholds for shipment.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {defects.map((d, i) => {
        const rec = RECOMMENDATIONS[d.type] || { action: "Manual Review", time: "—", cost: "—", note: "Uncommon defect type." };
        return (
          <div key={i} className="rounded-xl2 border border-ink-100 bg-white px-4 py-3 shadow-card">
            <div className="flex items-center justify-between">
              <p className="text-sm font-display font-semibold text-ink-900 capitalize">{d.type}</p>
              <span className="text-xs font-mono text-brand-600 font-medium">{rec.action}</span>
            </div>
            <p className="text-xs text-ink-500 mt-1">{rec.note}</p>
            {(rec.time || rec.cost) && (
              <div className="flex gap-4 mt-2 text-xs font-mono text-ink-700">
                {rec.time && <span>⏱ {rec.time}</span>}
                {rec.cost && <span>₹ {rec.cost.replace("₹", "")}</span>}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
