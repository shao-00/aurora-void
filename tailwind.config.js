/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-space': '#0a0a0f',
        'aurora-green': 'rgba(72, 219, 180, 0.4)',
        'aurora-purple': 'rgba(168, 85, 247, 0.4)',
        'aurora-blue': 'rgba(56, 189, 248, 0.4)',
        'stardust': '#f0f0ff',
      },
      fontFamily: {
        'outfit': ['Outfit', 'sans-serif'],
        'space': ['Space Grotesk', 'monospace'],
        'noto': ['Noto Sans SC', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
