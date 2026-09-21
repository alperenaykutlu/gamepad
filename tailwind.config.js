/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#040811',
          900: '#070d1a',
          850: '#0b1426',
          800: '#0f1c34',
          750: '#142340',
          700: '#1a2c4e',
          600: '#253d6b',
        },
        gamepad: {
          a: '#22c55e',
          b: '#ef4444',
          x: '#3b82f6',
          y: '#eab308',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'glow-blue': '0 0 20px -3px rgba(37, 99, 235, 0.45)',
        'glow-green': '0 0 20px -3px rgba(16, 185, 129, 0.45)',
        'glow-purple': '0 0 20px -3px rgba(139, 92, 246, 0.45)',
        'glow-orange': '0 0 20px -3px rgba(249, 115, 22, 0.45)',
      }
    },
  },
  plugins: [],
}
