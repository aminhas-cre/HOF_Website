import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand tokens keep their original names so existing classes work;
        // the values are the modern teal + amber palette.
        emerald: {
          DEFAULT: "#0a5d4a",
          dark: "#053a2e",
          light: "#12806a",
        },
        sand: {
          DEFAULT: "#f6faf8",
          dark: "#e6efeb",
        },
        gold: {
          DEFAULT: "#f2a93b",
          light: "#f9d18d",
          // Darker amber for text on light backgrounds (AA contrast).
          ink: "#8a5600",
        },
        ink: "#0f1c18",
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(5, 58, 46, 0.18)",
        lift: "0 24px 48px -20px rgba(5, 58, 46, 0.30)",
      },
      fontFamily: {
        // "serif" is kept as the heading-font alias used across components;
        // it now maps to a modern geometric sans.
        serif: ["var(--font-heading)", "-apple-system", "Helvetica", "Arial", "sans-serif"],
        sans: ["var(--font-body)", "-apple-system", "Helvetica", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
