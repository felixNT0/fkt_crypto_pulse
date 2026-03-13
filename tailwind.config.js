/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#42d392',      // Vue Green
        secondary: '#35495e',    // Vue Dark Blue/Navy
        accent: '#42d392',
        'bg-dark': '#1a1a1a',    // Dark background matching Vue docs
        'glass': 'rgba(255, 255, 255, 0.05)',
        'glass-border': 'rgba(255, 255, 255, 0.1)',
        'text-main': '#f8fafc',
        'text-dim': '#94a3b8',
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
