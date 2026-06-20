/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        nebula: {
          50: "#f5f3ff",
          100: "#ede9fe",
          200: "#ddd6fe",
          300: "#c4b5fd",
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
          700: "#6d28d9",
          800: "#5b21b6",
          900: "#4c1d95",
          950: "#2e1065",
        },
        cosmic: {
          pink: "#F472B6",
          purple: "#A78BFA",
          blue: "#818CF8",
          surface: "#0A0A0A",
          card: "#111111",
          muted: "#9E9E9E",
          subtle: "#525252",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
        display: ["Inter", "sans-serif"],
      },
      letterSpacing: {
        wide: "-0.04em",
        tight: "-0.02em",
      },
    },
  },
  plugins: [],
};
