// tailwind.config.js
export default {
  content: ["./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      keyframes: {
        fadeUp: {
          "0%": {
            opacity: "0",
            transform: "translateY(100px)",
            filter: "blur(20px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
            filter: "blur(0)",
          },
        },
      },
      animation: {
        fadeUp: "fadeUp 1s ease-in-out forwards",
        fadeUpDelay: "fadeUp 1s ease-in-out 0.4s forwards",
        fadeUpDelay2: "fadeUp 1s ease-in-out 0.7s forwards",
      },
    },
  },
  plugins: [],
};
