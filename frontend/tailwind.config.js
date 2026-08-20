/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172432",
        saffron: "#f08c2e",
        jade: "#1f7a69",
        mist: "#eef4f5",
        stone: "#dce6eb"
      },
      fontFamily: {
        display: ["Merriweather", "serif"],
        body: ["Noto Sans", "sans-serif"]
      },
      boxShadow: {
        gov: "0 10px 30px rgba(14, 44, 77, 0.08)"
      }
    }
  },
  plugins: []
};
