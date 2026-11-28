/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        yartz: {
          // Main
          'main-60-1': '#E3E4E8',
          'main-60-2': '#002834',
          'main-30-1': '#36454F',
          'main-30-2': '#383F45',
          // Accent
          'accent-1': '#0C586D',
          'accent-2': '#086B82',
          'accent-3': '#0087A1',
          // Neutral
          'neutral-95': '#E2E7E9',
          'neutral-90': '#CED4D5',
          'neutral-80': '#B9C0C2',
          'neutral-70': '#A5ACAF',
          'neutral-50': '#677275',
          'neutral-30': '#3E4A4F',
          'neutral-20': '#2A373B',
          'neutral-10': '#152328',
          'neutral-05': '#0D1416',
          // Action
          'error': '#E61C1F',
          'error-2': '#A62626',
          'warning': '#F2BD01',
          'warning-2': '#D49900',
          'info': '#45B1E8',
          'info-2': '#0C7CBB',
          'success': '#09A04E',
          'success-2': '#0A8E47',
          // Canvas
          'canvas-light': '#F0EFEF',
          'canvas-dark': '#1D1D1F',
        }
      },
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
        display: ['Poppins', 'sans-serif']
      },
      borderRadius: {
        'sheet': '32px',
        'sheet-lg': '48px',
        'sheet-xl': '64px'
      },
      boxShadow: {
        'sheet': '0 20px 48px -12px rgba(0, 40, 52, 0.08), 0 4px 16px -2px rgba(0, 40, 52, 0.04)',
        'sheet-dark': '0 24px 60px -12px rgba(0, 0, 0, 0.45)',
        'pill': '0 2px 8px rgba(0, 0, 0, 0.06)'
      }
    },
  },
  plugins: [],
}
