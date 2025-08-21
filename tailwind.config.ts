module.exports = {
  theme: {
    extend: {
      animation: {
        orbit: 'orbit 2s linear infinite',
        'pulse-ring': 'pulse-ring 2s ease-out infinite',
      },
      keyframes: {
        orbit: {
          '0%': { transform: 'translateX(-50%) rotate(0deg) translateY(60px) rotate(0deg)' },
          '100%': { transform: 'translateX(-50%) rotate(360deg) translateY(60px) rotate(-360deg)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.8)', opacity: '0.7' },
          '70%': { transform: 'scale(1.2)', opacity: '0' },
          '100%': { transform: 'scale(1.3)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
