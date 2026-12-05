/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#e6f4fb',
          100: '#bfe2f4',
          200: '#8fcbee',
          300: '#5db2e7',
          400: '#2d9be0',
          500: '#0E7DC2',
          600: '#0A5C94',
          700: '#084a77',
          800: '#06375a',
          900: '#04253d',
        },
        accent: '#1DA1F2',
        whatsapp: '#25D366',
        whatsappDark: '#128C7E',
      },
      fontFamily: {
        poppins: ['Poppins', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero: 'clamp(2rem, 5vw, 3.75rem)',
        section: 'clamp(1.5rem, 3vw, 2.25rem)',
        body: 'clamp(0.95rem, 1.4vw, 1.125rem)',
      },
    },
  },
  plugins: [],
};