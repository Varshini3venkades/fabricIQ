/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#EFF4FF",
          100: "#DBE6FE",
          500: "#3B71EF",
          600: "#2563EB",
          700: "#1D4ED8",
          900: "#172554",
        },
        ink: {
          950: "#0B1120",
          900: "#0F172A",
          700: "#334155",
          500: "#64748B",
          300: "#CBD5E1",
          100: "#F1F5F9",
        },
        accept: "#059669",
        reject: "#DC2626",
        warn: "#D97706",
        surface: "#FFFFFF",
        canvas: "#F6F8FB",
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "Inter", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,23,42,0.04), 0 8px 24px -8px rgba(15,23,42,0.10)",
        pop: "0 4px 12px -2px rgba(37,99,235,0.25)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(0%)" },
          "100%": { transform: "translateY(100%)" },
        },
        dash: {
          from: { strokeDashoffset: "251.2" },
        },
      },
      animation: {
        scan: "scan 1.8s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};
