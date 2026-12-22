/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#d7058d',
          dark: '#6f2c91',
          soft: '#d26f8d',
          tint: '#ffd1e6',
        },
        steel: {
          DEFAULT: '#9cbac5',
          dark: '#4d6f7c',
          light: '#e5f1f6',
        },
        slatebg: '#738a8e',
        panelgray: '#7d8084',
        footerdark: '#2e2e2e',
        background: '#f5f5f5',
        surface: '#FFFFFF',
        dark: '#141414',
        ink: '#333333',
        muted: '#666666',
        border: '#dedede',
      },
      fontFamily: {
        serif: ['Cinzel', 'Noto Sans Telugu', 'serif'],
        quote: ['Alice', 'Noto Sans Telugu', 'serif'],
        sans: ['Raleway', 'Noto Sans Telugu', 'system-ui', 'sans-serif'],
        telugu: ['Noto Sans Telugu', 'Raleway', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 1px 6px rgba(0, 0, 0, 0.06)',
        card: '0 6px 24px rgba(0, 0, 0, 0.08)',
        elevated: '0 18px 45px rgba(0, 0, 0, 0.14)',
      },
    },
  },
  plugins: [],
};
