/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        naseeb: {
          coral: '#E07B4C',
          teal: '#7FBFB5',
          dusty: '#C4A69D',
          lavender: '#C8B4DC',
          peach: '#E6C8B4',
          cream: '#F5F0EB',
          dark: '#1A1A1A',
          text: '#2D2D2D',
        }
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      borderRadius: {
        'arch': '100px 100px 0 0',
      }
    },
  },
  plugins: [],
}
