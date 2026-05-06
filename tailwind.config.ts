import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        jateng: {
          green: '#2D6A4F',
          light: '#52B788',
          cream: '#FEFAE0',
          brown: '#D4A373',
          dark: '#1B4332',
        }
      }
    },
  },
  plugins: [],
}
export default config