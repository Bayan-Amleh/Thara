
module.exports = {
  content: [
    "./**/*.{html,js}",
    "!./node_modules/**",
    "!./dist/**",
  ],
  theme: {
    extend: {
      colors: {
        thara: {
          dark: "#1C1F17",
          cream: "#F3EBDD",
          gold: "#C9993F",
          "gold-light": "#DFAA47",
          green: "#2F4A3A",
          "green-dark": "#253B2E",
        },
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter", "sans-serif"],
      },
      letterSpacing: {
        brand: "0.26em",
      },
    },
  },
  plugins: [],
};
