import type { Config } from "tailwindcss";

const withVar = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1rem", screens: { "2xl": "1240px" } },
    extend: {
      colors: {
        bg: withVar("bg"),
        surface: withVar("surface"),
        "surface-2": withVar("surface-2"),
        border: withVar("border"),
        fg: withVar("fg"),
        muted: withVar("muted"),
        primary: { DEFAULT: withVar("primary"), fg: withVar("primary-fg"), soft: withVar("primary-soft") },
        accent: { DEFAULT: withVar("accent"), fg: withVar("accent-fg"), soft: withVar("accent-soft") },
        sky: { DEFAULT: withVar("sky"), soft: withVar("sky-soft") },
        success: { DEFAULT: withVar("success"), soft: withVar("success-soft") },
        warning: { DEFAULT: withVar("warning"), soft: withVar("warning-soft") },
        danger: { DEFAULT: withVar("danger"), soft: withVar("danger-soft") },
      },
      fontFamily: {
        sans: ["'Inter Variable'", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["'Plus Jakarta Sans Variable'", "'Inter Variable'", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      // Escala do manual (p. 10): Título 1 40/48, Título 2 28/36, texto 16/24, apoio 14/20, legenda 12/16.
      fontSize: {
        "title-1": ["2.5rem", { lineHeight: "3rem", fontWeight: "700" }],
        "title-2": ["1.75rem", { lineHeight: "2.25rem", fontWeight: "700" }],
        hero: ["clamp(2.5rem, 6vw, 4rem)", { lineHeight: "1.05", fontWeight: "800" }],
      },
      // Raio com significado: sm em tags, lg em campos e botões, xl em cards, 2xl em fotos.
      borderRadius: { sm: "0.25rem", lg: "0.5rem", xl: "0.75rem", "2xl": "1.25rem" },
      boxShadow: {
        card: "0 1px 2px rgb(22 58 61 / 0.06)",
        lift: "0 2px 4px rgb(22 58 61 / 0.06), 0 10px 18px -8px rgb(22 58 61 / 0.22)",
      },
      keyframes: {
        "fade-in": { from: { opacity: "0", transform: "translateY(4px)" }, to: { opacity: "1", transform: "none" } },
        shimmer: { "100%": { transform: "translateX(100%)" } },
        pop: { "0%": { transform: "scale(1)" }, "40%": { transform: "scale(1.3)" }, "100%": { transform: "scale(1)" } },
      },
      animation: { "fade-in": "fade-in .25s ease-out both", pop: "pop .35s ease-out" },
    },
  },
  plugins: [],
};

export default config;
