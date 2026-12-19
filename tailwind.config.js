/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#05070D', 900: '#070B14', 800: '#0A1020', 700: '#0F172B', 600: '#16203A' },
        brand: {
          50: '#e6f4fb', 100: '#bfe2f4', 200: '#8fcbee', 300: '#5db2e7', 400: '#2d9be0',
          500: '#0E7DC2', 600: '#0A5C94', 700: '#084a77', 800: '#06375a', 900: '#04253d',
        },
        neon: '#38BDF8',
        ion: '#7DD3FC',
        signal: '#E5383B',
        accent: '#1DA1F2',
        whatsapp: '#25D366',
        whatsappDark: '#128C7E',
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        poppins: ['"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero: 'clamp(2.1rem, 4.9vw, 4.5rem)',
        section: 'clamp(2rem, 4.2vw, 3.6rem)',
        body: 'clamp(0.98rem, 1.3vw, 1.125rem)',
      },
    },
  },
  plugins: [],
};
