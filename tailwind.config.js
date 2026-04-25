/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#8A64FC",
        accent1: "#AC86FC",
        accent2: "#8266F0",
        secondary: "#06DAC9",
        tertiary: "#1997DA",
        neutral1: "#000000",
        neutral2: "#FFFFFF",
        neutral3: "#7E7A89",
        sectionTitle: "#5B5A5A",
        sectionText: "#A9A9A9",
        brandBackground: "#222222",
        gray18: "#2E2E2E",
        footerBackground: "#252525",
        separator: "#707070",
        darkGray: "#3E3E3E",
        gray7: "#121212",
        gray11: "#1C1C1C",
        gray97: "#476E7F",
        gray82: "#1D1D1D",
        gray12: "#1F1F1F",
        mediumBlue: "#1997DA",
      },
      keyframes: {
        scrollX: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        typewriter: {
          to: {
            left: "100%",
          },
        },
        blink: {
          "0%": {
            opacity: "0",
          },
          "0.1%": {
            opacity: "1",
          },
          "50%": {
            opacity: "1",
          },
          "50.1%": {
            opacity: "0",
          },
          "100%": {
            opacity: "0",
          },
        },
      },
      animation: {
        scrollX: "scrollX 30s linear infinite",
        typewriter: "typewriter 2s steps(11) forwards",
        caret:
          "typewriter 2s steps(11) forwards, blink 2s steps(11) infinite 2s",
      },
      boxShadow: {
        innerLeft: "-10px 0 10px -5px rgba(0, 0, 0, 0.5)",
        innerRight: "10px 0 10px -5px rgba(0, 0, 0, 0.5)",
      },
      backgroundImage: {
        "gradient-to-r": "linear-gradient(to right, #AC86FC, #1997DA)",
      },
    },
  },
  plugins: [],
};
