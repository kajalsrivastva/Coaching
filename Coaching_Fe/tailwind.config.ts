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
        primary: {
          DEFAULT: "#1a3a8f",  // PCC deep blue
          light: "#2952c4",
          dark: "#0f2260",
        },
        accent: {
          DEFAULT: "#e85d04",  // PCC orange
          light: "#f48c06",
        },
        gold: "#ffd60a",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        hindi: ["Noto Sans Devanagari", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
