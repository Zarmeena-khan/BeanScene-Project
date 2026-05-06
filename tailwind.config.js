/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-cream': '#F5ECD7',
        'surface': '#FFFFFF',
        'surface2': '#FDF6EC',
        'brown-dark': '#6B3A2A',
        'brown-mid': '#A0522D',
        'amber-warm': '#C8860A',
        'text-espresso': '#2C1810',
        'text-warm': '#7A5C4A',
        'cream': '#FDF6EC',
      },
      fontFamily: {
        playfair: ['var(--font-playfair)'],
        lato: ['var(--font-lato)'],
        dancing: ['var(--font-dancing)'],
      },
      keyframes: {
        fadeUp: {
          from: { 
            opacity: '0',
            transform: 'translateY(24px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        blink: {
          '0%, 80%, 100%': { opacity: '0' },
          '40%': { opacity: '1' },
        },
        'pulse-slow': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.08)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.6s ease-out',
        shimmer: 'shimmer 1.5s infinite',
        blink: 'blink 1.4s infinite',
        'pulse-slow': 'pulse-slow 2s infinite',
      },
      boxShadow: {
        'warm': '0 4px 20px rgba(107, 58, 42, 0.12)',
      },
    },
  },
  plugins: [],
}
