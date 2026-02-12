/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "gold": "#999360", // власний колір
        "milch":"#F5F3E8",
        "hell-pink":"#D8B4A6",
        "dunkel-pink":"#CFA096",
        "green":"#4F5D3B",
        "hell-green":"#A3B17F",
        "dunkel-green":"#2F4636",
      },
    },
  },
  plugins: [],
}

