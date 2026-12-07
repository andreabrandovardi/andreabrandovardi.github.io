/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{njk,html,js,md}"],
  theme: {
    extend: {
      colors: {
        ink: "#121212",   // header e footer
        surface: "#242424", // sfondo principale
        panel: "#1c1c1c", // placeholder / riquadri
        line: "#2a2a2a",  // linee sottili
        paper: "#ebebe8", // testo principale
        mute: "#8c8c88"   // testo secondario
      },
      fontFamily: {
        sans: ['Montserrat', "system-ui", "-apple-system", "Segoe UI", "sans-serif"]
      },
      maxWidth: { wide: "1800px" }
    }
  },
  plugins: []
};
