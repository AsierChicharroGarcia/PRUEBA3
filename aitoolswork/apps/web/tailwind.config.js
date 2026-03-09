/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { 50:'#f0fdf4', 100:'#dcfce7', 500:'#22c55e', 600:'#16a34a', 700:'#15803d', 900:'#14532d' },
        ink:   { 50:'#fafaf9', 100:'#f5f5f4', 200:'#e7e5e4', 400:'#a8a29e', 500:'#78716c', 700:'#44403c', 900:'#1c1917' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body:    ['var(--font-body)', 'sans-serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '70ch',
            color: '#44403c',
            a: { color: '#16a34a', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } },
            'h1,h2,h3,h4': { color: '#1c1917', fontWeight: '700' },
            code: { background: '#f5f5f4', padding: '2px 6px', borderRadius: '4px', fontWeight: '400' },
            'code::before': { content: '""' },
            'code::after':  { content: '""' },
          }
        }
      }
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
