/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'hsl(220, 80%, 95%)',
          100: 'hsl(220, 80%, 90%)',
          500: 'hsl(220, 80%, 50%)',
          600: 'hsl(220, 80%, 40%)',
          700: 'hsl(220, 80%, 30%)',
        },
        accent: {
          50: 'hsl(180, 70%, 95%)',
          100: 'hsl(180, 70%, 90%)',
          500: 'hsl(180, 70%, 45%)',
          600: 'hsl(180, 70%, 35%)',
        },
        surface: 'hsl(220, 15%, 98%)',
        background: 'hsl(220, 15%, 95%)',
        'text-primary': 'hsl(220, 15%, 15%)',
        'text-secondary': 'hsl(220, 15%, 45%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0,0%,0%,0.08)',
        'overlay': '0 12px 32px hsla(0,0%,0%,0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.25s cubic-bezier(0.22,1,0.36,1)',
      },
    },
  },
  plugins: [],
}