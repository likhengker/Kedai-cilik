/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cyberBg: '#050505',
        cyberCard: '#111111',
        cyberBlue: '#0070f3',
        cyberRed: '#e11d48',
        cyberText: '#ededed',
        cyberMuted: '#888888'
      }
    },
  },
  plugins: [],
}
