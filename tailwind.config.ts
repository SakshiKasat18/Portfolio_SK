import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        surface: "#0b1220",
        panel: "#10182a",
        accentA: "#22d3ee",
        accentB: "#a78bfa"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(34,211,238,0.2), 0 8px 30px rgba(34,211,238,0.08)"
      }
    }
  },
  plugins: []
};

export default config;
