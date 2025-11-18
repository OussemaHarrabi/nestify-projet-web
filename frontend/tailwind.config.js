/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Airbnb color palette
        airbnb: {
          50: "#fff5f5",
          100: "#ffe3e3",
          200: "#ffc9c9",
          300: "#ffa8a8",
          400: "#ff8787",
          500: "#FF5A5F", // Main Airbnb red/pink
          600: "#e04347",
          700: "#c13339",
          800: "#a12a2f",
          900: "#7d1f23",
        },
        primary: {
          50: "#fff5f5",
          100: "#ffe3e3",
          200: "#ffc9c9",
          300: "#ffa8a8",
          400: "#ff8787",
          500: "#FF5A5F",
          600: "#e04347",
          700: "#c13339",
          800: "#a12a2f",
          900: "#7d1f23",
        },
        secondary: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
        },
      },
      fontFamily: {
        sans: [
          "Circular",
          "-apple-system",
          "BlinkMacSystemFont",
          "Roboto",
          "Helvetica Neue",
          "sans-serif",
        ],
      },
      boxShadow: {
        airbnb: "0 2px 4px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.08)",
        "airbnb-hover": "0 2px 4px rgba(0,0,0,0.18), 0 4px 12px rgba(0,0,0,0.15)",
      },
      borderRadius: {
        airbnb: "12px",
      },
    },
  },
  plugins: [],
};
