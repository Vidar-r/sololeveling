import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'sl-dark': '#0a0e27',
        'sl-darker': '#050811',
        'sl-blue': '#1e3a8a',
        'sl-blue-light': '#3b82f6',
        'sl-neon': '#00d9ff',
        'sl-neon-dark': '#0099cc',
        'sl-accent': '#1e40af',
      },
      boxShadow: {
        'neon': '0 0 10px #00d9ff, 0 0 20px #00d9ff, 0 0 30px #00d9ff',
        'neon-sm': '0 0 5px #00d9ff, 0 0 10px #00d9ff',
        'neon-blue': '0 0 10px #3b82f6, 0 0 20px #3b82f6',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-neon': 'pulse-neon 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        glow: {
          '0%': { opacity: '0.5' },
          '100%': { opacity: '1' },
        },
        'pulse-neon': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 10px #00d9ff, 0 0 20px #00d9ff' },
          '50%': { opacity: '0.8', boxShadow: '0 0 5px #00d9ff, 0 0 10px #00d9ff' },
        },
      },
    },
  },
  plugins: [],
}
export default config

