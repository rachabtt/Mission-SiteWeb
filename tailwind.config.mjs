/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        mission: {
          primary: "#E98A8F",
          secondary: "#F9D5D7",
          tint: "#FEEEEE",
          accent: "#BB8EAB",
          text: "#2A1F23",
          muted: "#7A666C",
          bg: "#FFF8F8",
          dark: "#3A0307",
          cream: "#FFF3F3",
          darkMuted: "#D8B8BC",
          ink: "#2A1F23",
          line: "#F2D8DC",
          surface: "#FFF8F8",
          blue: "#E98A8F",
          green: "#BB8EAB",
          mint: "#FEEEEE",
        },
      },
      boxShadow: {
        soft: "0 22px 60px rgba(42, 31, 35, 0.10)",
        glow: "0 20px 70px rgba(233, 138, 143, 0.22)",
        dark: "0 24px 70px rgba(58, 3, 7, 0.24)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
