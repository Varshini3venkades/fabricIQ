const SEVERITY_COLOR = {
  high: "#DC2626",
  medium: "#D97706",
  low: "#2563EB",
};

/**
 * Draws normalized (0–1) bounding boxes over its parent container.
 * Parent must be `position: relative` and share the image/video's aspect ratio.
 */
export default function BoundingBoxOverlay({ defects = [] }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      {defects.map((d, i) => {
        const [x1, y1, x2, y2] = d.bbox;
        const x = x1 * 100;
        const y = y1 * 100;
        const w = (x2 - x1) * 100;
        const h = (y2 - y1) * 100;
        const color = SEVERITY_COLOR[d.severity] || SEVERITY_COLOR.low;
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              fill="none"
              stroke={color}
              strokeWidth="0.6"
              rx="1.2"
              vectorEffect="non-scaling-stroke"
            />
            <rect
              x={x}
              y={Math.max(0, y - 4.5)}
              width={Math.max(w, 20)}
              height="4.5"
              rx="1"
              fill={color}
            />
            <text
              x={x + 1}
              y={Math.max(0, y - 4.5) + 3.4}
              fontSize="3"
              fontFamily="JetBrains Mono, monospace"
              fill="#FFFFFF"
              fontWeight="600"
            >
              {d.type} {(d.confidence * 100).toFixed(0)}%
            </text>
          </g>
        );
      })}
    </svg>
  );
}
