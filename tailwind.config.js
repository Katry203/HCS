/** @type {import('tailwindcss').Config} */
import plugin from 'tailwindcss/plugin'

// Fluid type scale, exposed as --font-* custom properties and text-* utilities.
const typeScale = {
  'hero-title': 'clamp(4rem, 9vw, 8.5rem)',
  'hero-subtitle': 'clamp(1.25rem, 2.3vw, 2.25rem)',
  'section-title': 'clamp(2rem, 4.2vw, 3.75rem)',
  'card-title': 'clamp(1.375rem, 1.8vw, 1.75rem)',
  lead: 'clamp(1.125rem, 1.6vw, 1.5rem)',
  paragraph: 'clamp(1rem, 1.05vw, 1.0625rem)',
  price: 'clamp(2.5rem, 3.2vw, 3rem)',
  button: 'clamp(0.9375rem, 1vw, 1rem)',
  meta: 'clamp(0.8125rem, 0.9vw, 0.875rem)',
  micro: 'clamp(0.6875rem, 0.75vw, 0.75rem)',
  'display-number': 'clamp(3.25rem, 5vw, 4.5rem)',
}

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
        arabic: ['Cairo', 'sans-serif'],
      },
      fontSize: Object.fromEntries(
        Object.keys(typeScale).map((name) => [name, `var(--font-${name})`]),
      ),
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      addBase({
        ':root': Object.fromEntries(
          Object.entries(typeScale).map(([name, value]) => [`--font-${name}`, value]),
        ),
      })
    }),
  ],
}
