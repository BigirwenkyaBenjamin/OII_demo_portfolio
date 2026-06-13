/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:    '#0B0B0B',
        'bg-1':'#111111',
        'bg-2':'#1A1A1A',
        'bg-3':'#222222',
        cyan:  { DEFAULT: '#00D4D4', dim: '#00A0A0' },
        amber: { DEFAULT: '#FFB347', dim: '#CC8A30' },
        muted: '#6B6B6B',
        faint: '#2A2A2A',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body:    ['"DM Sans"', 'sans-serif'],
        mono:    ['"Space Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
