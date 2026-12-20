import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "rgb(var(--surface-rgb) / <alpha-value>)",
        raised: "rgb(var(--raised-rgb) / <alpha-value>)",
        invert: "var(--invert-bg)",
        "on-invert": "var(--on-invert)",
        "on-invert-muted": "var(--on-invert-muted)",
        "invert-line": "var(--invert-line)",
        "accent-invert": "var(--accent-invert)",
        foreground: "var(--text)",
        muted: "var(--text-muted)",
        faint: "var(--text-faint)",
        accent: "var(--accent)",
        "accent-hover": "var(--accent-hover)",
        "accent-faint": "var(--accent-faint)",
        champagne: "var(--champagne)",
        line: "var(--line)",
        "line-strong": "var(--line-strong)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        label: ["0.6875rem", { lineHeight: "1", letterSpacing: "0.18em" }],
        "label-lg": ["0.75rem", { lineHeight: "1", letterSpacing: "0.16em" }],
        "body-sm": ["0.9375rem", { lineHeight: "1.6" }],
        body: ["1.0625rem", { lineHeight: "1.65" }],
        copy: ["1.0625rem", { lineHeight: "1.65" }],
        "copy-sm": ["0.9375rem", { lineHeight: "1.6" }],
        "body-lg": ["1.125rem", { lineHeight: "1.7" }],
        h4: ["1.375rem", { lineHeight: "1.35", letterSpacing: "-0.01em" }],
        h3: ["clamp(1.5rem, 2.4vw, 2.125rem)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        h2: ["clamp(2rem, 3.6vw, 3.25rem)", { lineHeight: "1.08", letterSpacing: "-0.015em" }],
        display: ["clamp(2.5rem, 5vw, 4.5rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "display-xl": [
          "clamp(3rem, 7vw, 6.5rem)",
          { lineHeight: "0.98", letterSpacing: "-0.02em" },
        ],
        numeral: ["clamp(2.5rem, 4vw, 4rem)", { lineHeight: "0.9" }],
      },
      spacing: {
        section: "clamp(6rem, 12vh, 11.25rem)",
        gutter: "clamp(1.5rem, 4vw, 5rem)",
      },
      maxWidth: {
        content: "1440px",
        prose: "68ch",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      transitionDuration: {
        700: "700ms",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "fade-up": "fadeUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
