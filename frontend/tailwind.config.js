/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F7F5F0",
        surface: "#FFFFFF",
        ink: "#16241F",
        primary: { DEFAULT: "#1F6F5C", dark: "#14493D" },
        accent: "#C9743B",
        muted: "#7C8C86",
        border: "#E4E1D8",
        success: "#3D8F6C",
        warning: "#D98E2C",
        danger: "#B8453D",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
