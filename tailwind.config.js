/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    container: {
      center: true,
      padding: '1rem', // default padding
      screens: {
        sm: '540px',
        md: '720px',
        lg: '960px',
        xl: '1140px',
        '2xl': '1320px',
      },
    },

    screens: {
      'sm': '640px',   // tablets
      'md': '768px',   // small laptops
      'slg': '991px',
      'lg': '1024px',  // laptops
      'xl': '1280px',  // desktops
      '2xl': '1536px', // large screens
      '3xl': '1600px',
    },

    extend: {
      colors: {
        dark: {
          50: '#E6E8EB',
          100: '#BFC5CF',
          200: '#99A3B3',
          300: '#667085',
          400: '#334155',
          500: '#0A0F1A',
          600: '#080D17',
          700: '#060A12',
          800: '#04070D',
          900: '#020406',
        },
        dark2: '#0c1220',
        primary: {
          50: '#E8F0FE',
          100: '#C6D9FB',
          200: '#A3C2F8',
          300: '#6FA0F3',
          400: '#3B7DEE',
          500: '#135BEC',
          600: '#104FD0',
          700: '#0D43B4',
          800: '#0A3698',
          900: '#072A7C',
        },
        secondary: {
          50: '#F1F5F9',
          100: '#E2E8F0',
          200: '#CBD5E1',
          300: '#94A3B8',
          400: '#7C8FA6',
          500: '#64748B',
          600: '#556276',
          700: '#475261',
          800: '#39424C',
          900: '#2B3237',
        },
        secondary2: '#94A3B8',
      }
    },
  },
  plugins: [],
}
