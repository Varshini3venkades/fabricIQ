import BoundingBoxOverlay from "./BoundingBoxOverlay";
import QualityScore from "./QualityScore";
import RecommendationCard, { StatusBadge } from "./RecommendationCard";

function InfoRow({ label, value }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-ink-100 last:border-0">
      <span className="text-sm text-ink-500 font-body">{label}</span>
      <span className="text-sm font-medium text-ink-900 font-body">{value}</span>
    </div>
  );
}

export default function FabricDetails({ record, onBack }) {
  if (!record) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="font-body text-sm text-ink-500 hover:text-ink-900 flex items-center gap-1.5"
        >
          ← Back to inspection
        </button>
        <StatusBadge status={record.status} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-brand-600 uppercase tracking-wide">{record.fabricId}</p>
          <h2 className="font-display text-2xl font-bold text-ink-900">Inspection Report</h2>
        </div>
        <div className="flex gap-2">
          <button className="font-display text-sm font-semibold border border-ink-100 bg-white hover:bg-ink-100 text-ink-700 px-4 py-2 rounded-xl2 shadow-card">
            Download PDF
          </button>
          <button className="font-display text-sm font-semibold bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-xl2 shadow-pop">
            Approve Shipment
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6">
        {/* Left: images + info */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl2 shadow-card border border-ink-100 overflow-hidden">
            <div className="relative aspect-video bg-ink-950">
              {record.beforeImage && (
                <img src={record.beforeImage} alt="Fabric" className="w-full h-full object-contain" />
              )}
              {record.defects.length > 0 && <BoundingBoxOverlay defects={record.defects} />}
            </div>
            <div className="px-5 py-3 border-t border-ink-100 flex items-center justify-between">
              <span className="text-xs font-mono text-ink-500">Inspection capture with AI overlay</span>
              <span className="text-xs font-mono text-ink-500">{record.defects.length} regions flagged</span>
            </div>
          </div>

          <div className="bg-white rounded-xl2 shadow-card border border-ink-100 p-5">
            <h3 className="font-display font-bold text-ink-900 mb-2">Fabric Information</h3>
            <InfoRow label="Batch Number" value={record.batch} />
            <InfoRow label="Supplier" value={record.supplier} />
            <InfoRow label="Material" value={record.material} />
            <InfoRow label="Color" value={record.color} />
            <InfoRow label="Roll Length" value={record.rollLength} />
            <InfoRow label="Inspection Date" value={record.inspectionDate} />
            <InfoRow label="Inspector" value={record.inspector} />
          </div>

          <div className="bg-white rounded-xl2 shadow-card border border-ink-100 p-5">
            <h3 className="font-display font-bold text-ink-900 mb-3">Inspection Timeline</h3>
            <div className="space-y-3">
              {record.timeline.map((t, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex flex-col items-center pt-1">
                    <span className="w-2 h-2 rounded-full bg-brand-600" />
                    {i < record.timeline.length - 1 && <span className="w-px flex-1 bg-ink-100 mt-1" style={{ minHeight: "18px" }} />}
                  </div>
                  <div className="flex-1 flex items-center justify-between pb-2">
                    <span className="text-sm text-ink-900 font-body">{t.label}</span>
                    <span className="text-xs font-mono text-ink-500">{t.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: score + defects + recommendation */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl2 shadow-card border border-ink-100 p-5 flex flex-col items-center">
            <QualityScore score={record.score} grade={record.grade} size={140} />
            <p className="text-xs text-ink-500 mt-3 text-center font-body">
              Composite score from severity-weighted defect analysis
            </p>
          </div>

          <div className="bg-white rounded-xl2 shadow-card border border-ink-100 p-5">
            <h3 className="font-display font-bold text-ink-900 mb-3">
              Detected Defects — {record.defects.length}
            </h3>
            {record.defects.length === 0 ? (
              <p className="text-sm text-ink-500 font-body">None detected during this pass.</p>
            ) : (
              <div className="space-y-2">
                {record.defects.map((d, i) => (
                  <div key={i} className="flex items-center justify-between text-sm bg-ink-100/60 rounded-lg px-3 py-2">
                    <span className="font-medium text-ink-900 capitalize">{d.type}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-ink-500">{(d.confidence * 100).toFixed(0)}%</span>
                      <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full ${
                        d.severity === "high" ? "bg-reject/10 text-reject" :
                        d.severity === "medium" ? "bg-warn/10 text-warn" : "bg-brand-100 text-brand-600"
                      }`}>
                        {d.severity}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl2 shadow-card border border-ink-100 p-5">
            <h3 className="font-display font-bold text-ink-900 mb-3">Recommendation</h3>
            <RecommendationCard defects={record.defects} />
          </div>
        </div>
      </div>
    </div>
  );
}
