import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Theme-aware semantic tokens */
        canvas: "var(--bg-canvas)",
        surface: "var(--bg-surface)",
        card: "var(--bg-card)",
        ink: "var(--text-primary)",
        "ink-muted": "var(--text-secondary)",
        "ink-subtle": "var(--text-muted)",
        outline: "var(--border-ink)",
        line: "var(--border-soft)",

        /* Logo Brand Colors (AGPLogo.jpeg) */
        sapphire: {
          DEFAULT: "#1D44A8",
          light: "#3B6AE8",
          dark: "#102357",
          deep: "#09122B",
        },
        crimson: {
          DEFAULT: "#C81D35",
          light: "#E63950",
          dark: "#911225",
        },
        gold: {
          DEFAULT: "#E5A922",
          light: "#F7C948",
          dark: "#B88010",
        },
        cream: {
          DEFAULT: "#FBF6EC",
          warm: "#F2E6CE",
          soft: "#FFFDF8",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        editorial: "0.14em",
        wide: "0.06em",
      },
      boxShadow: {
        "cartoon-sm": "3px 3px 0px var(--shadow-color)",
        cartoon: "5px 5px 0px var(--shadow-color)",
        "cartoon-lg": "8px 8px 0px var(--shadow-color)",
        "cartoon-gold": "5px 5px 0px #E5A922",
        "cartoon-crimson": "5px 5px 0px #C81D35",
        "cartoon-sapphire": "5px 5px 0px #1D44A8",
      },
      keyframes: {
        "note-float": {
          "0%, 100%": { transform: "translateY(0px) rotate(-4deg)" },
          "50%": { transform: "translateY(-10px) rotate(4deg)" },
        },
        "vinyl-spin": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "note-float": "note-float 5s ease-in-out infinite",
        "vinyl-spin": "vinyl-spin 24s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
