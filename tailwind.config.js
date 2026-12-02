/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cocoa: {
          950: '#2B1D18', // Primary dark text, sidebar
          800: '#4A3026', // Brand primary, primary button
          700: '#654333', // Dark hover/accent
        },
        caramel: {
          500: '#B98252', // Accent, icons, highlights
          600: '#A37042',
        },
        cream: {
          50: '#FFFCF7',  // Primary background
          100: '#F8F0E5', // Secondary surface
          200: '#EDE0CF', // Soft border
          300: '#DFCDBC',
        },
        status: {
          success: '#287A55',
          warning: '#B7791F',
          danger: '#B54738',
          info: '#426B8A',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      borderRadius: {
        'card': '18px', // 16-20px as per UI-GUIDELINE
        'input': '11px', // 10-12px as per UI-GUIDELINE
      },
      boxShadow: {
        'soft': '0 2px 10px rgba(43, 29, 24, 0.05)',
        'medium': '0 8px 24px rgba(43, 29, 24, 0.08)',
        'elevated': '0 16px 36px rgba(43, 29, 24, 0.12)',
      }
    },
  },
  plugins: [],
}
