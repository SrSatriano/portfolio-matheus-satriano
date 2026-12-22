import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#040508",
          50: "#090b10",
          100: "#0e1118",
          200: "#161b26",
          300: "#222938",
        },
        signal: {
          emerald: "#10b981",
          ice: "#38bdf8",
          amber: "#f59e0b",
          rose: "#f43f5e",
          violet: "#a78bfa",
        },
      },
      fontFamily: {
        display: ["var(--font-bricolage)", "system-ui", "sans-serif"],
        body: ["var(--font-plex)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
