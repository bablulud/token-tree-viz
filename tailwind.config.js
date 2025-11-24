/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./templates/**/*.html",
  ],
  theme: {
    extend: {
        colors: {
            primary: '#0F172A',
            secondary: '#334155',
            accent: '#2563eb',
        },
        fontFamily: {
            sans: ['Inter', 'sans-serif'],
        }
    },
  },
  plugins: [],
}
