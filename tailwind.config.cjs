const plugin = require('tailwindcss/plugin');
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/styles/**/*.ts'],
  corePlugins: { preflight: false },
  theme: { extend: {
    keyframes: {
"hero-copy-enter": {"from":{"opacity":"0","transform":"translateY(18px)"},"to":{"opacity":"1","transform":"translateY(0)"}},
"hero-portrait-enter": {"from":{"opacity":"0","transform":"translateX(24px)"},"to":{"opacity":"1","transform":"translateX(0)"}},
"hero-pattern-enter": {"from":{"opacity":"0","transform":"rotate(0deg) scale(.97)"},"to":{"opacity":"1","transform":"rotate(3deg) scale(1)"}},

      'cart-enter': { from: { transform: 'translateX(100%)', opacity: '.5' }, to: { transform: 'translateX(0)', opacity: '1' } },
      'cart-backdrop': { from: { opacity: '0' }, to: { opacity: '1' } },
      'auth-panel': { from: { opacity: '0', transform: 'translateY(6px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      'square-enter': { from: { opacity: '0', rotate: '-10deg', scale: '.94' }, to: { opacity: '1', rotate: '0deg', scale: '1' } },
      'section-enter': { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
    },
    animation: {
      'cart-enter': 'cart-enter .45s cubic-bezier(.22,1,.36,1) both',
      'cart-backdrop': 'cart-backdrop .3s ease-out both',
      'auth-panel': 'auth-panel .35s ease-out both',
      'square-enter': 'square-enter 1.2s cubic-bezier(.22,1,.36,1) both',
      'section-enter': 'section-enter 1s cubic-bezier(.22,1,.36,1) both',
    },
    fontFamily: {
    readable: ["Arial", "Helvetica", "sans-serif"],
    serif: ['var(--font-dm-serif-display)', 'Georgia', 'serif'],
    sans: ['var(--font-seasons)', 'Georgia', 'serif'],
    playful: ['var(--font-caprasimo)', 'sans-serif'],
  } } },
  plugins: [plugin(({ addBase }) => {
    addBase({ ':root': {
      '--font-serif': 'var(--font-dm-serif-display), Georgia, serif',
      '--font-sans': 'var(--font-seasons), Georgia, serif',
    } });
  })],
};
