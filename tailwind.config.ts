import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#211a17",
        paper: "#fffdf8",
        mist: "#f7f2ea",
        line: "#eadfd2",
        soft: "#f1ece4",
        muted: "#81766e",
        cream: "#fff6d8",
        peach: "#ffe5cf",
        rose: "#ffe4ec",
        mint: "#dff6e8",
        sky: "#dff2ff",
        aqua: "#d9fbf6",
        lilac: "#eee5ff"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"]
      }
    }
  },
  plugins: []
};

export default config;
