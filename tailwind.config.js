/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#06101f',
          900: '#0a1b31',
          800: '#102a4c',
          700: '#173a66',
        },
        med: {
          700: '#155a9e',
          600: '#1a6bbf',
          500: '#2280dd',
        },
        accent: {
          500: '#12a5c6',
          400: '#2cbfde',
        },
        mist: {
          50: '#f6f9fc',
          100: '#eef3f8',
          200: '#dfe8f1',
          300: '#c9d6e3',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      maxWidth: {
        wrap: '76rem',
      },
    },
  },
  plugins: [],
};
