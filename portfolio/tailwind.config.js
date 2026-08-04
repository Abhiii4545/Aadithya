/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Light & smooth: warm off-white base, golden-yellow accents.
        bg: {
          DEFAULT: '#faf7ef',
          soft: '#f3eee1',
          card: '#ffffff',
          elevated: '#ffffff',
        },
        line: 'rgba(66,52,18,0.10)',
        ink: {
          DEFAULT: '#211d15',
          soft: '#6a6355',
          faint: '#9b9484',
        },
        // Golden yellow -> amber, with warm-orange as the secondary highlight.
        accent: {
          DEFAULT: '#eab308',
          soft: '#a16207',
          deep: '#854d0e',
          glow: 'rgba(234,179,8,0.45)',
          alt: '#ea580c',
          altdeep: '#9a3412',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
      },
      maxWidth: {
        content: '1200px',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.7' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'marquee-reverse': 'marquee-reverse 40s linear infinite',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite',
        'pulse-glow': 'pulse-glow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
