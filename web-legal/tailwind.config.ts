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
          DEFAULT: "#c67e3d",
          light: "#e5a663",
          dark: "#8c531a",
          muted: "rgba(184,115,51,0.15)",
          border: "rgba(184,115,51,0.4)",
          glow: "rgba(184,115,51,0.1)",
        },
        black: {
          deep: "#050505",
          soft: "#0f0f0f",
        },
        glass: {
          bg: "rgba(255,255,255,0.03)",
          border: "rgba(255,255,255,0.08)",
        },
      },
      fontFamily: {
        sans: ["Outfit", "sans-serif"],
      },
      backgroundImage: {
        "copper-radial":
          "radial-gradient(circle at 0% 0%, rgba(184,115,51,0.05) 0%, transparent 50%), radial-gradient(circle at 100% 100%, rgba(184,115,51,0.05) 0%, transparent 50%)",
      },
    },
  },
  plugins: [],
};

export default config;
