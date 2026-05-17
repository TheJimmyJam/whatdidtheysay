import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111111',
        'ink-soft': '#3a3a3a',
        mute: '#6b6b6b',
        rule: '#d8d8d8',
        paper: '#fafaf7',
        card: '#ffffff',
        signal: '#b3261e',
        consistent: '#1f6f3c',
        mixed: '#b8860b',
      },
      fontFamily: {
        serif: ['Georgia', '"Times New Roman"', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['"SFMono-Regular"', 'Menlo', 'Consolas', 'monospace'],
      },
      letterSpacing: {
        tightish: '-0.01em',
        kicker: '0.14em',
      },
    },
  },
  plugins: [],
};

export default config;
