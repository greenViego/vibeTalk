/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // You can add custom colors for "VibeTalk" here later
      colors: {
        vibe: {
          warm: '#fb923c', // Orange-400
          cool: '#3b82f6', // Blue-500
          risk: '#ef4444', // Red-500
        }
      }
    },
  },
  plugins: [],
}