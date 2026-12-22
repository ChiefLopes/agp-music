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
        line: "var(--border-line)",
        "line-strong": "var(--border-strong)",

        /* Logo Brand Colors (AGPLogo.jpeg) */
        sapphire: {
          DEFAULT: "#1D44A8",
          light: "#3B6AE8",
          dark: "#102357",
          deep: "#09122B",
          night: "#060B1A",
        },
        crimson: {
          DEFAULT: "#C81D35",
          light: "#E63950",
          dark: "#911225",
        },
        gold: {
          DEFAULT: "#E5A922",
          light: "#F2C45A",
          dark: "#B88010",
        },
        cream: {
          DEFAULT: "#FBF6EC",
          warm: "#F3EADF",
          soft: "#FFFDF9",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        editorial: "0.18em",
        refined: "0.1em",
        tightDisplay: "-0.025em",
      },
      boxShadow: {
        soft: "0 20px 50px -24px rgba(9, 18, 43, 0.16)",
        frame: "0 30px 70px -28px rgba(9, 18, 43, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
