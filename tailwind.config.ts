import type { Config } from "tailwindcss";
const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./public/stitch_webpage_redesign_project/**/*.html",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#134231",
        "on-primary": "#FFFFFF",
        "primary-container": "#2D5A47",
        "on-primary-container": "#9FCFB7",
        secondary: "#97472E",
        "on-secondary": "#FFFFFF",
        "secondary-container": "#FFDBD0",
        "on-secondary-container": "#772F18",
        tertiary: "#5B2E2D",
        "on-tertiary": "#FFFFFF",
        error: "#BA1A1A",
        "on-error": "#FFFFFF",
        background: "#FBF9F5",
        "on-background": "#1B1C1A",
        surface: "#FBF9F5",
        "surface-container-lowest": "#FFFFFF",
        "surface-container-low": "#F5F3EF",
        "surface-container": "#EFEEEA",
        "surface-container-high": "#EAE8E4",
        "on-surface": "#1B1C1A",
        "surface-variant": "#DCE5DE",
        "on-surface-variant": "#414944",
        outline: "#717974",
        "outline-variant": "#C0C8C2",
        "inverse-surface": "#30312E",
        "inverse-on-surface": "#F2F0ED",
        brand: {
          navy: "var(--color-navy)", blue: "var(--color-blue)",
          cream: "var(--color-cream)", pale: "var(--color-pale)",
          ink: "var(--color-ink)", muted: "var(--color-muted)",
          line: "var(--color-line)"
        }
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "6px",
        md: "8px",
        lg: "12px",
        full: "9999px",
        xl2: "1.25rem",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        "section-sm": "48px",
        "section-lg": "80px",
        "page-margin": "32px",
      },
      fontFamily: {
        sans: ["var(--font-instrument-sans)", "sans-serif"],
        display: ["var(--font-instrument-serif)", "serif"],
        headline: ["var(--font-instrument-serif)", "serif"],
        title: ["var(--font-instrument-sans)", "sans-serif"],
        body: ["var(--font-instrument-sans)", "sans-serif"],
        label: ["var(--font-instrument-sans)", "sans-serif"],
      },
      fontSize: {
        "display-lg": ["64px", { lineHeight: "68px", letterSpacing: "-0.5px", fontWeight: "400" }],
        "display-lg-mobile": ["32px", { lineHeight: "36px", letterSpacing: "-0.25px", fontWeight: "400" }],
        "headline-lg": ["42px", { lineHeight: "48px", letterSpacing: "-0.25px", fontWeight: "400" }],
        "headline-lg-mobile": ["28px", { lineHeight: "34px", letterSpacing: "0px", fontWeight: "400" }],
        "headline-md": ["30px", { lineHeight: "36px", letterSpacing: "0px", fontWeight: "400" }],
        "title-lg": ["20px", { lineHeight: "28px", letterSpacing: "-0.1px", fontWeight: "600" }],
        "title-md": ["16px", { lineHeight: "24px", letterSpacing: "0px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", letterSpacing: "0px", fontWeight: "400" }],
        "body-md": ["15px", { lineHeight: "24px", letterSpacing: "0px", fontWeight: "400" }],
        "body-sm": ["13px", { lineHeight: "20px", letterSpacing: "0.1px", fontWeight: "400" }],
        "label-lg": ["14px", { lineHeight: "20px", letterSpacing: "0.1px", fontWeight: "500" }],
        "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.5px", fontWeight: "500" }],
      },
      transitionDuration: {
        "state-change": "150ms",
        "surface-enter": "250ms",
      },
      transitionDelay: {
        "state-change": "0ms",
        "surface-enter": "0ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
      },
      boxShadow: { soft: "0 12px 35px rgba(20,43,69,.08)" }
    }
  },
  plugins: []
};
export default config;
