/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "gold": "#999360", // власний колір
        "gold-rot":"#F3B990",
      },
    },
  },
  plugins: [],
}

