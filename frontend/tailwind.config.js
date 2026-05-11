/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        googleBlue: '#1a73e8',
        googleLightBlue: '#e8f0fe',
        googleRed: '#ea4335',
        googleYellow: '#fbbc04',
        googleGreen: '#34a853',
        googleGrey: '#f1f3f4',
        googleDarkGrey: '#5f6368'
      }
    },
  },
  plugins: [],
}
