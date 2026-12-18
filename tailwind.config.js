/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    fontFamily: { display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'], sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'] },
    colors: { mist: '#eef0f6', ink: '#1c1747', ultra: '#4b3bff', blush: '#ff8fc0', haze: '#dfe2ef' },
    keyframes: {
      rise: { from: { opacity: 0, transform: 'translateY(28px)' }, to: { opacity: 1, transform: 'none' } },
      pop: { from: { opacity: 0, transform: 'scale(.96) translateY(12px)' }, to: { opacity: 1, transform: 'none' } },
      float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
    },
    animation: { rise: 'rise .8s cubic-bezier(.2,.7,.2,1) both', pop: 'pop .3s ease-out both', float: 'float 6s ease-in-out infinite' },
  } },
  plugins: [],
}
