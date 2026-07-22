import QualityScore from "./QualityScore";
import RecommendationCard, { StatusBadge } from "./RecommendationCard";
import { computeQualityScore } from "../mockData";

export default function ResultsPanel({ defects = [], clean, loading, error, onViewReport }) {
  const { score, grade, status } = computeQualityScore(defects);

  return (
    <div className="bg-white border border-ink-100 rounded-xl2 shadow-card h-full flex flex-col overflow-hidden">
      <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
        <h3 className="font-display text-base font-bold text-ink-900">AI Detection Panel</h3>
        {!loading && !error && (defects.length > 0 || clean) && <StatusBadge status={clean ? "Accepted" : status} />}
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {error && (
          <div className="border border-reject/20 bg-reject/5 text-reject text-sm px-3 py-2.5 rounded-xl2 font-body">
            {error}
          </div>
        )}

        {!error && loading && (
          <div className="flex flex-col items-center py-8 gap-3">
            <div className="w-8 h-8 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-ink-500 font-body">Running detection passes…</p>
          </div>
        )}

        {!error && !loading && !clean && defects.length === 0 && (
          <p className="text-sm text-ink-500 font-body italic text-center py-6">
            Run an analysis to see results here.
          </p>
        )}

        {!error && !loading && (clean || defects.length > 0) && (
          <>
            <div className="flex items-center justify-center py-2">
              <QualityScore score={clean ? 100 : score} grade={clean ? "A" : grade} />
            </div>

            <div>
              <p className="text-xs font-display font-bold uppercase tracking-wide text-ink-500 mb-2">
                Detected Defects — {defects.length}
              </p>
              {clean ? (
                <div className="rounded-xl2 border border-accept/20 bg-accept/5 px-4 py-3">
                  <p className="text-sm font-display font-semibold text-accept">No defects found</p>
                  <p className="text-xs text-ink-500 mt-0.5">Fabric passes inspection.</p>
                </div>
              ) : (
                <div className="space-y-1.5">
                  {defects.map((d, i) => (
                    <div key={i} className="flex items-center justify-between text-sm bg-ink-100/60 rounded-lg px-3 py-2">
                      <span className="font-body font-medium text-ink-900 capitalize">{d.type}</span>
                      <span className="font-mono text-xs text-ink-500">{(d.confidence * 100).toFixed(0)}%</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <p className="text-xs font-display font-bold uppercase tracking-wide text-ink-500 mb-2">
                Recommendation
              </p>
              <RecommendationCard defects={defects} />
            </div>

            {onViewReport && (
              <button
                onClick={onViewReport}
                className="w-full font-display font-semibold text-sm text-brand-600 border border-brand-100 bg-brand-50 hover:bg-brand-100 rounded-xl2 py-2.5 transition-colors"
              >
                View Full Report →
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
