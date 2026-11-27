/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#030712',
          900: '#0b1120',
          850: '#111827',
          800: '#1e293b',
          750: '#273549',
          700: '#334155',
        nexus: {
          bg: '#070a0e',
          surface: '#0a0f14',
          card: '#0d141b',
          cardHover: '#111b24',
          border: '#15222d',
          borderLight: '#1e3343',
          emerald: '#10b981',
          emeraldGlow: '#059669',
          cyan: '#06b6d4',
          teal: '#14b8a6',
          muted: '#627688',
          text: '#f1f5f9',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ping-slow': 'ping 2.5s cubic-bezier(0, 0, 0.2, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
    },
  },
  plugins: [],
}
