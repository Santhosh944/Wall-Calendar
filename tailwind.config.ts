import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#1e2433',
        'panel-bg': '#f9f7f4',
        ink: '#1a1a2e',
        'ink-muted': '#6b7280',
        accent: '#e53e3e',
        gold: '#b7791f',
        'gold-bg': '#fefce8',
        border: '#e5e7eb',
        'ring-dot': '#d1ccc4',
        'blue-active': '#3b82f6',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      fontSize: {
        'month-heading': ['38px', { lineHeight: '1.1', fontWeight: '700' }],
        'day-number': ['14px', { lineHeight: '1.4', fontWeight: '400' }],
        'weekday-label': ['10px', { lineHeight: '1', fontWeight: '500', letterSpacing: '0.15em' }],
        'notes-label': ['10px', { lineHeight: '1', fontWeight: '600', letterSpacing: '0.2em' }],
        'sidebar-nav': ['12px', { lineHeight: '1', fontWeight: '500', letterSpacing: '0.08em' }],
      },
      screens: {
        'mobile': '600px',
        'tablet-portrait': '768px',
        'tablet': '1024px',
      },
    },
  },
  plugins: [],
}

export default config
