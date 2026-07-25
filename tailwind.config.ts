import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "#ff2e9a",
        bg: {
          base: "#0f0820",
          page: "#160d2e",
        },
        surface: {
          DEFAULT: "#1e1444",
          alt: "#1c1240",
          raised: "#221650",
        },
        border: {
          DEFAULT: "#372272",
          strong: "#3f2a80",
          subtle: "#281a5e",
          subtle2: "#33206b",
          hairline: "#472f8c",
        },
        text: {
          primary: "#f3ebff",
          bright: "#ece0ff",
          secondary: "#d9c7ff",
          muted: "#b39ae6",
          dim: "#9c81d6",
          faint: "#7d63b8",
          faint2: "#6a4fb5",
        },
        positive: "#2bf0a0",
        negative: "#ff5c8a",
      },
      fontFamily: {
        display: ['"Archivo Black"', "Impact", "sans-serif"],
        cond: ['"Oswald"', "Impact", "sans-serif"],
        body: ['"Barlow"', "system-ui", "sans-serif"],
        condbody: ['"Barlow Condensed"', "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1280px",
      },
      boxShadow: {
        glow: "0 0 22px -6px #ff2e9a",
      },
      borderRadius: {
        none: "0px",
      },
    },
  },
  plugins: [],
};
export default config;
