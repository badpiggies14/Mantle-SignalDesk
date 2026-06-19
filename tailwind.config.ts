import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0e2b22",
        moss: "#1f7a4d",
        mint: "#9cf2bf",
        paper: "#f7f4ea",
        linen: "#fffdf7",
        graphite: "#26342f"
      },
      boxShadow: {
        desk: "0 24px 70px rgba(14, 43, 34, 0.12)",
        line: "0 1px 0 rgba(14, 43, 34, 0.08)"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
