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
        ink: "#101820",
        paper: "#fafaf9",
        mist: "rgba(255, 255, 255, 0.52)",
        line: "rgba(17, 24, 32, 0.08)",
        soft: "rgba(17, 24, 32, 0.07)",
        muted: "#5a6a72",
        cream: "rgba(255, 255, 255, 0.58)",
        peach: "rgba(255, 208, 192, 0.34)",
        rose: "rgba(246, 199, 218, 0.3)",
        mint: "rgba(92, 174, 114, 0.18)",
        sky: "rgba(180, 218, 240, 0.3)",
        aqua: "rgba(163, 226, 216, 0.28)",
        lilac: "rgba(204, 192, 244, 0.3)",
        pine: "#1a3a2a",
        moss: "#2d5a3e"
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "SF Pro Text", "SF Pro Display", "Helvetica Neue", "Arial", "sans-serif"],
        serif: ["-apple-system", "BlinkMacSystemFont", "SF Pro Display", "Helvetica Neue", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
