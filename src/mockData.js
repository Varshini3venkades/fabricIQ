// Toggle this to false once the FastAPI backend is live.
export const USE_MOCK = true;

export const RECOMMENDATIONS = {
  hole: { action: "Reject Fabric", time: null, cost: null, note: "Structural damage — not repairable." },
  tear: { action: "Reject Fabric", time: null, cost: null, note: "Structural damage — not repairable." },
  stain: { action: "Cleaning Required", time: "20 min", cost: "₹30", note: "Localized surface stain." },
  "color fade": { action: "Steam Press", time: "5 min", cost: "₹10", note: "Minor tonal inconsistency." },
  snag: { action: "Manual Rethread", time: "12 min", cost: "₹15", note: "Isolated pulled thread." },
  wrinkle: { action: "Steam Press", time: "5 min", cost: "₹10", note: "Cosmetic, easily corrected." },
};

export const MOCK_ANALYZE_RESPONSE = {
  defects: [
    { type: "hole", confidence: 0.92, bbox: [0.12, 0.18, 0.28, 0.34], severity: "high" },
    { type: "stain", confidence: 0.78, bbox: [0.55, 0.4, 0.78, 0.62], severity: "medium" },
    { type: "color fade", confidence: 0.61, bbox: [0.3, 0.65, 0.6, 0.85], severity: "low" },
  ],
  clean: false,
};

export const MOCK_CLEAN_RESPONSE = {
  defects: [],
  clean: true,
};

export function mockLiveFrame() {
  const pool = [
    { type: "hole", confidence: 0.88, bbox: [0.2, 0.2, 0.35, 0.4], severity: "high" },
    { type: "stain", confidence: 0.7, bbox: [0.5, 0.3, 0.68, 0.55], severity: "medium" },
    { type: "snag", confidence: 0.55, bbox: [0.6, 0.6, 0.75, 0.78], severity: "low" },
  ];
  const count = Math.floor(Math.random() * 3);
  const defects = pool.slice(0, count).map((d) => ({
    ...d,
    confidence: Math.max(0.4, Math.min(0.99, d.confidence + (Math.random() - 0.5) * 0.1)),
  }));
  return { defects, clean: defects.length === 0 };
}

const SEVERITY_WEIGHT = { high: 35, medium: 15, low: 6 };

export function computeQualityScore(defects = []) {
  const score = Math.max(0, 100 - defects.reduce((sum, d) => sum + (SEVERITY_WEIGHT[d.severity] || 5), 0));
  let grade = "A";
  if (score < 60) grade = "D";
  else if (score < 75) grade = "C";
  else if (score < 90) grade = "B";
  const status = defects.some((d) => d.severity === "high")
    ? "Rejected"
    : defects.length
    ? "Needs Repair"
    : "Accepted";
  return { score, grade, status };
}

// Static demo record for the Fabric Details page.
export function buildMockFabricRecord(result, imageSrc) {
  const { score, grade, status } = computeQualityScore(result?.defects || []);
  return {
    fabricId: "FB-2026-00417",
    batch: "BT-8821",
    supplier: "Sundaram Textiles Pvt. Ltd.",
    material: "Cotton Poplin",
    color: "Slate Blue",
    rollLength: "48.5 m",
    inspectionDate: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
    inspector: "Inspection Officer — Line 3",
    beforeImage: imageSrc,
    defects: result?.defects || [],
    score,
    grade,
    status,
    timeline: [
      { label: "Uploaded for inspection", time: "10:02 AM" },
      { label: "AI detection pass completed", time: "10:02 AM" },
      { label: `Quality grade assigned — ${grade}`, time: "10:03 AM" },
      { label: `Recommendation: ${status}`, time: "10:03 AM" },
    ],
  };
}
