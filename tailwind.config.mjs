/** @type {import('tailwindcss').Config} */

const defaultTheme = require('tailwindcss/defaultTheme');



export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        libre: ['"Libre Baskerville"', ...defaultTheme.fontFamily.sans],
        exo: ['"Roboto"', ...defaultTheme.fontFamily.sans],
        ibm: ['"IMB+Plex+Mono"', ...defaultTheme.fontFamily.sans],
        englebert: ['"Englebert'],
        quando: ['"Quando'],
        poiret: ['"Poiret One'],
        orbitron: ['"Orbitron"', ...defaultTheme.fontFamily.sans],
        rajdhani: ['"Rajdhani"', ...defaultTheme.fontFamily.sans],
        crypto: ['"Rajdhani"', '"Orbitron"', ...defaultTheme.fontFamily.sans],
      }
    },
  },
  plugins: [],
};
