import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        'brand-background': '#ebe9dc',
        'brand-surface': '#fbfaf4',    // White for cards
        'brand-primary': '#2f624e',   // Soft purple/blue
        'brand-secondary': '#c7dbc4', // Lighter purple/blue
        'brand-accent': '#b65d36',    // Muted orange for highlights
        'brand-text-primary': '#24382d', // Dark gray for text
        'brand-text-secondary': '#4a6456', // Lighter gray for secondary text
        'brand-border': '#d4ddcc',   // Light border color
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
} 