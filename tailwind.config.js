/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./assets/js/**/*.js"],
  theme: {
    extend: {
      colors: {
        // Structure / authority
        navy: {
          950: "#020617",
          900: "#0F172A",
          800: "#1E293B",
          700: "#334155",
        },
        royal: "#1E3A8A", // secondary deep blue
        // Green accent (premium emerald, not a playful bright green)
        emerald: {
          900: "#064E3B",
          800: "#065F46",
          700: "#047857", // CTA on light (white text passes AA)
          600: "#059669",
          500: "#10B981", // accents on dark navy
          400: "#34D399",
        },
        // Neutrals
        canvas: "#F8FAFC",
        surface: "#FFFFFF",
        muted: "#EEF2F6",
        line: "#E2E8F0",
        ink: "#0B1220",
        slate: {
          600: "#475569",
          500: "#64748B",
          400: "#94A3B8",
        },
      },
      fontFamily: {
        sans: ["'IBM Plex Sans'", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial", "sans-serif"],
        display: ["'IBM Plex Serif'", "Georgia", "'Times New Roman'", "serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      maxWidth: {
        container: "1200px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(2,6,23,0.05)",
        md: "0 4px 12px rgba(2,6,23,0.08)",
        lg: "0 16px 40px rgba(2,6,23,0.10)",
        xl: "0 28px 60px rgba(2,6,23,0.16)",
        ring: "0 0 0 1px rgba(15,23,42,0.06)",
      },
      borderRadius: {
        xl: "14px",
        "2xl": "20px",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        draw: {
          from: { "stroke-dashoffset": "1" },
          to: { "stroke-dashoffset": "0" },
        },
      },
    },
  },
  plugins: [],
};
