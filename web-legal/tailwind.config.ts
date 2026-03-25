import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        copper: {
          DEFAULT: "#b5622a",
          light:   "#d4844d",
          dark:    "#8a4520",
          muted:   "rgba(181,98,42,0.15)",
          border:  "rgba(181,98,42,0.4)",
        },
        ink: {
          DEFAULT: "#0a0a0a",
          900:     "#111111",
          800:     "#1a1a1a",
          700:     "#242424",
          600:     "#2e2e2e",
          500:     "#3a3a3a",
        },
        sand: {
          DEFAULT: "#e8e0d5",
          dark:    "#c8bfb2",
          muted:   "#a89f94",
        },
      },
      fontFamily: {
        sans:  ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
