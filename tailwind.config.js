/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0F0E',
        pitch: '#101615',
        surface: '#151D1B',
        line: '#24312C',
        bone: '#E9EEEA',
        muted: '#9AACA3',
        // The lens accents are not classes — they live as RGB triplets in
        // src/data/lenses.ts and reach the page through the --accent variable.
        accent: 'rgb(var(--accent) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Archivo Variable"', 'Archivo', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        kicker: '0.18em',
      },
      maxWidth: {
        shell: '78rem',
      },
    },
  },
  plugins: [],
};
