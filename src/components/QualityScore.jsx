const GRADE_COLOR = {
  A: "#059669",
  B: "#2563EB",
  C: "#D97706",
  D: "#DC2626",
};

export default function QualityScore({ score = 100, grade = "A", size = 120 }) {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = GRADE_COLOR[grade] || GRADE_COLOR.A;

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#EEF2F7" strokeWidth="10" />
        <circle
          className="gauge-ring"
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 60 60)"
        />
        <text x="60" y="56" textAnchor="middle" fontSize="26" fontWeight="700" fill="#0F172A" fontFamily="Plus Jakarta Sans, sans-serif">
          {score}
        </text>
        <text x="60" y="76" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="Inter, sans-serif">
          / 100
        </text>
      </svg>
      <span
        className="mt-1 text-xs font-display font-bold px-2.5 py-1 rounded-full"
        style={{ color, backgroundColor: `${color}1A` }}
      >
        Grade {grade}
      </span>
    </div>
  );
}
