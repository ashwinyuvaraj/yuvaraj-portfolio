/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        lavender: '#CCCCFF',
        slate: '#A3A3CC',
        violet: '#5C5C99',
        indigo: '#292966',
        paper: '#FFFFFF',
        ink: '#000000',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'trace-gradient': 'linear-gradient(135deg, #292966 0%, #5C5C99 50%, #292966 100%)',
        'lavender-gradient': 'linear-gradient(135deg, #CCCCFF 0%, #A3A3CC 100%)',
      },
      keyframes: {
        'pulse-node': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.6)', opacity: '0.4' },
        },
        'trace-draw': {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'scan': {
          '0%': { backgroundPosition: '0% 0%' },
          '100%': { backgroundPosition: '0% 200%' },
        },
        'blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
      animation: {
        'pulse-node': 'pulse-node 2s ease-in-out infinite',
        'trace-draw': 'trace-draw 2.4s ease-out forwards',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'scan': 'scan 8s linear infinite',
        'blink': 'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
}
