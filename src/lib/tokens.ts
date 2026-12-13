/** Single source of truth for the Onkar Lonkar portfolio visual system. */
export const designTokens = {
  color: {
    navy: "#142B45", blue: "#4779A8", cream: "#F8F7F3",
    pale: "#EAF1F7", white: "#FFFFFF", ink: "#202B38",
    muted: "#718096", line: "#E4E8ED", success: "#2F7657",
    warning: "#8A5A13", danger: "#9B3D32"
  },
  typography: {
    display: "Manrope", body: "Inter",
    scale: { xs: "0.75rem", sm: "0.875rem", base: "1rem", lg: "1.125rem", xl: "1.25rem", "2xl": "1.5rem", "3xl": "1.875rem", "4xl": "2.25rem", "5xl": "3rem" }
  },
  radius: { card: "1rem", control: "0.625rem", pill: "9999px" },
  content: { maxWidth: "1160px", readingWidth: "760px" }
} as const;
