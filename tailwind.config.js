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
        white: 'rgb(var(--tw-white) / <alpha-value>)',
        gray: {
          800: 'rgb(var(--tw-gray-800) / <alpha-value>)',
          900: 'rgb(var(--tw-gray-900) / <alpha-value>)',
        },
        dark: {
          50: '#E6E8EB',
          100: '#BFC5CF',
          200: '#99A3B3',
          300: '#667085',
          400: '#334155',
          500: 'rgb(var(--tw-dark-500) / <alpha-value>)',
          600: 'rgb(var(--tw-dark-600) / <alpha-value>)',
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
          100: 'rgb(var(--tw-secondary-100) / <alpha-value>)',
          200: 'rgb(var(--tw-secondary-200) / <alpha-value>)',
          300: 'rgb(var(--tw-secondary-300) / <alpha-value>)',
          400: 'rgb(var(--tw-secondary-400) / <alpha-value>)',
          500: 'rgb(var(--tw-secondary-500) / <alpha-value>)',
          600: '#556276',
          700: 'rgb(var(--tw-secondary-700) / <alpha-value>)',
          800: 'rgb(var(--tw-secondary-800) / <alpha-value>)',
          900: 'rgb(var(--tw-secondary-900) / <alpha-value>)',
        },
        secondary2: '#94A3B8',
        accent: {
          50:  '#FFF4E5',
          100: '#FFE3BF',
          200: '#FFCC85',
          300: '#FFB04D',
          400: '#FF9933',
          500: '#FF7A1A',
          600: '#F2620A',
          700: '#C94F08',
          800: '#9E3E08',
          900: '#7A310A',
        },
        rail: {
          green: '#0F9D58',
          navy: '#0A1F44',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #135BEC 0%, #3B7DEE 45%, #FF7A1A 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(19,91,236,0.15) 0%, rgba(255,122,26,0.12) 100%)',
      },
      boxShadow: {
        'glow-primary': '0 0 24px rgba(19, 91, 236, 0.35)',
        'glow-accent': '0 0 24px rgba(255, 122, 26, 0.35)',
      },
    },
  },
  plugins: [],
}
