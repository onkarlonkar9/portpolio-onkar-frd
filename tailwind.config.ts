import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "var(--color-navy)", blue: "var(--color-blue)",
          cream: "var(--color-cream)", pale: "var(--color-pale)",
          ink: "var(--color-ink)", muted: "var(--color-muted)",
          line: "var(--color-line)"
        }
      },
      fontFamily: { sans: ["var(--font-inter)"], display: ["var(--font-manrope)"] },
      boxShadow: { soft: "0 12px 35px rgba(20,43,69,.08)" },
      borderRadius: { xl2: "1.25rem" }
    }
  },
  plugins: []
};
export default config;
