export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans:    ["Instrument Sans", "system-ui", "-apple-system", "sans-serif"],
        heading: ["Instrument Sans", "system-ui", "sans-serif"],
        serif:   ["Instrument Serif", "Georgia", "serif"],
        mono:    ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      colors: {
        obsidian: "#0A0A09",
        bone: "#F2EFE9",
        stone: "#E6E2D8",
        ink: "#111110",
        primary: "#FF5626",
      },
    },
  },
  plugins: [],
};
