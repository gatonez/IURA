import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        copper: {
          DEFAULT: "#b5622a",
          light:   "#d4844d",
          dark:    "#8a4520",
          muted:   "#7a3e1f",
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
      borderColor: {
        DEFAULT: "#2e2e2e",
      },
      keyframes: {
        slide: {
          "0%":   { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        slide: "slide 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
