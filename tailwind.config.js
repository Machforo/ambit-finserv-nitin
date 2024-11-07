/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",

    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        'xxs': '360px',
        'xs': '530px',
      },
      keyframes: {
        slideflash: {
          "0%, 100%": {
            transform: "translateX(-100%) translateY(-100%)",
            opacity: "0",
          },
          "50%": { transform: "translateX(0) translateY(0)", opacity: "1" },
        },
      },
      animation: {
        slideflash: "slideflash 3s ease-in-out infinite",
      },
      colors: { // Moved the colors definition here
        darkred: "#f30402",
      },
    },
  },
  plugins: [],
};
