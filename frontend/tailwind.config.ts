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
        canvas: "var(--bg-canvas)",
        surface: "var(--bg-surface)",
        studio: "var(--bg-studio)",
        subtle: "var(--bg-subtle)",
        obsidian: "var(--bg-obsidian)",
        ink: {
          DEFAULT: "var(--ink-primary)",
          secondary: "var(--ink-secondary)",
          muted: "var(--ink-muted)",
          ondark: "var(--ink-on-dark)",
        },
        cedar: {
          DEFAULT: "var(--accent-cedar)",
          hover: "var(--accent-cedar-hover)",
          soft: "var(--accent-cedar-soft)",
        },
        whatsapp: {
          DEFAULT: "var(--accent-whatsapp)",
          hover: "var(--accent-whatsapp-hover)",
        },
        bronze: "var(--accent-bronze)",
        hairline: "var(--border-hairline)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        card: "var(--shadow-card)",
        cardHover: "var(--shadow-hover)",
      },
      borderRadius: {
        card: "16px",
        panel: "20px",
      },
    },
  },
  plugins: [],
};

export default config;
