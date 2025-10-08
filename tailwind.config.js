/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(222, 47%, 11%)',
        text: 'hsl(210, 40%, 98%)',
        error: 'hsl(0, 84%, 60%)',
        accent: 'hsl(142, 76%, 36%)',
        border: 'hsl(217, 33%, 25%)',
        primary: 'hsl(221, 83%, 53%)',
        success: 'hsl(142, 76%, 36%)',
        surface: 'hsl(217, 33%, 17%)',
        warning: 'hsl(38, 92%, 50%)',
        textMuted: 'hsl(215, 20%, 65%)',
        accentMuted: 'hsl(142, 30%, 88%)',
        primaryHover: 'hsl(221, 83%, 45%)',
        surfaceHover: 'hsl(217, 33%, 22%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(222, 47%, 5%, 0.5)',
        'glow': '0 0 24px hsla(142, 76%, 36%, 0.3)',
        'cardHover': '0 12px 32px hsla(222, 47%, 5%, 0.6)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      animation: {
        'pulse': 'pulse 2s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        'fadeIn': 'fadeIn 300ms cubic-bezier(0.22, 1, 0.36, 1)',
        'slideIn': 'slideIn 300ms cubic-bezier(0.22, 1, 0.36, 1)',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}