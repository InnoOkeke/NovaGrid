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
          DEFAULT: "#092B55",
          deep: "#061E3D",
          light: "#113F77",
        },
        gold: {
          DEFAULT: "#FFB800",
          hover: "#E5A600",
          ink: "#8A5A00",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          soft: "#F6F8FB",
          border: "#DCE3EE",
        },
        ink: {
          DEFAULT: "#152238",
          muted: "#687386",
        },
        emeraldBrand: "#0E9F6E",
      },
      fontFamily: {
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 1px 2px rgba(9, 43, 85, 0.04), 0 8px 24px rgba(9, 43, 85, 0.06)",
        elevated: "0 4px 12px rgba(9, 43, 85, 0.06), 0 20px 44px rgba(9, 43, 85, 0.10)",
      },
    },
  },
  plugins: [],
};

export default config;
