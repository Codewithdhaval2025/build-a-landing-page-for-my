import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#06152B",
          900: "#0A1F3D",
          800: "#12305A",
          700: "#1D467D",
        },
        clinical: {
          50: "#EEF8FF",
          100: "#D9EEFF",
          500: "#0077CC",
          600: "#005FA6",
          700: "#004B85",
        },
        tealcare: {
          50: "#ECFEFF",
          100: "#CFFAFE",
          500: "#0D9488",
          600: "#0F766E",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        clinical: "0 20px 50px -15px rgba(10, 31, 61, 0.14)",
        card: "0 6px 24px -6px rgba(10, 31, 61, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
