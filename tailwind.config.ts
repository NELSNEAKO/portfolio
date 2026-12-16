import type { Config } from "tailwindcss";

// Brand tokens live in src/app/globals.css (:root). Components use these names only.
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: v("paper"),
        surface: v("surface"),
        ink: { DEFAULT: v("ink"), soft: v("ink-soft"), muted: v("ink-muted") },
        line: v("line"),
        brand: { DEFAULT: v("brand"), hover: v("brand-hover"), soft: v("brand-soft") },
        mark: v("mark"),
        success: v("success"),
        danger: v("danger"),
        night: { DEFAULT: v("night"), soft: v("night-soft") },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: { sm: "4px", md: "8px", lg: "14px" },
      maxWidth: { page: "72rem" },
      boxShadow: { overlay: "0 18px 40px -18px rgb(20 22 26 / 0.35)" },
    },
  },
  plugins: [],
};

export default config satisfies Config;
