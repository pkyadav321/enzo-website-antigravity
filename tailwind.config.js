export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans:    ["Plus Jakarta Sans", "system-ui", "-apple-system", "sans-serif"],
        heading: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
        serif:   ["Plus Jakarta Sans", "system-ui", "sans-serif"],
        mono:    ["Space Grotesk", "ui-sans-serif", "sans-serif"],
      },
      colors: {
        obsidian: "#09090B",
        vermilion: "#E52B1E",
        zincSurface: "#F4F4F5",
        white: "#FFFFFF",
        ink: "#09090B",
        primary: "#E52B1E",
      },
    },
  },
  plugins: [],
};
