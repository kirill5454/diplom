import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      colors: {
        ink: { DEFAULT: "#0c1222", muted: "#5c6578" },
        surface: { DEFAULT: "#f6f4f0", card: "#ffffff", accent: "#e8f5e9" },
        brand: { DEFAULT: "#1b6b3a", hover: "#14532d", soft: "#c8e6c9" },
      },
    },
  },
  plugins: [],
} satisfies Config;
