/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      boxShadow: {
        gold: "0 10px 25px rgba(255, 215, 0, 0.2)"
      },
      gradientColorStops: {
        gold1: "#FFD700",
        gold2: "#FFB700"
      }
    },
  },
  plugins: [],
};