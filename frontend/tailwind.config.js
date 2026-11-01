/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neo: {
          yellow: '#FFE500',
          pink: '#FF4E78',
          mint: '#00F08B',
          blue: '#3B82F6',
          sky: '#38BDF8',
          purple: '#A855F7',
          orange: '#FF7700',
          cream: '#FDFBF7',
          canvas: '#F4EFE6',
          dark: '#121212',
          card: '#FFFFFF',
          muted: '#71717A'
        }
      },
      boxShadow: {
        'neo-sm': '2px 2px 0px 0px #000000',
        'neo': '4px 4px 0px 0px #000000',
        'neo-md': '5px 5px 0px 0px #000000',
        'neo-lg': '8px 8px 0px 0px #000000',
        'neo-xl': '12px 12px 0px 0px #000000',
        'neo-yellow': '4px 4px 0px 0px #FFE500',
        'neo-pink': '4px 4px 0px 0px #FF4E78',
        'neo-mint': '4px 4px 0px 0px #00F08B',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      borderWidth: {
        '3': '3px',
      }
    },
  },
  plugins: [],
}
