import type { Config } from 'tailwindcss';

// Màu lấy từ CSS variables (kênh RGB) trong app/globals.css để hỗ trợ light/dark
// và modifier độ trong suốt (vd. bg-accent/10).
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        surface: token('surface'),
        'surface-2': token('surface-2'),
        fg: token('fg'),
        muted: token('muted'),
        line: token('line'),
        accent: token('accent'),
        'on-accent': token('on-accent'),
        success: token('success'),
      },
      fontFamily: {
        heading: ['var(--font-sora)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['var(--font-manrope)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      // Thang chữ Phase 5 (desktop → mobile co giãn bằng clamp).
      fontSize: {
        display: ['clamp(2.25rem, 1.4rem + 3.6vw, 3.5rem)', { lineHeight: '1.14', letterSpacing: '-0.02em', fontWeight: '600' }],
        h1: ['clamp(2rem, 1.3rem + 2.8vw, 2.75rem)', { lineHeight: '1.18', letterSpacing: '-0.02em', fontWeight: '600' }],
        h2: ['clamp(1.625rem, 1.2rem + 1.8vw, 2.125rem)', { lineHeight: '1.24', letterSpacing: '-0.015em', fontWeight: '600' }],
        h3: ['clamp(1.375rem, 1.1rem + 1.2vw, 1.75rem)', { lineHeight: '1.29', letterSpacing: '-0.01em', fontWeight: '600' }],
        h4: ['1.375rem', { lineHeight: '1.36', letterSpacing: '-0.005em', fontWeight: '600' }],
        'body-l': ['1.125rem', { lineHeight: '1.667' }],
        body: ['1rem', { lineHeight: '1.75' }],
        'body-s': ['0.875rem', { lineHeight: '1.714' }],
        caption: ['0.75rem', { lineHeight: '1.5' }],
      },
      boxShadow: {
        card: '0 1px 2px rgb(var(--shadow) / 0.05), 0 6px 20px -10px rgb(var(--shadow) / 0.10)',
        'card-hover': '0 2px 4px rgb(var(--shadow) / 0.06), 0 14px 32px -12px rgb(var(--shadow) / 0.16)',
      },
      // Motion tokens (Phase 5 motion-spec).
      transitionDuration: {
        fast: '160ms',
        std: '240ms',
        slow: '360ms',
      },
      transitionTimingFunction: {
        primary: 'cubic-bezier(0.22, 1, 0.36, 1)',
        exit: 'cubic-bezier(0.4, 0, 1, 1)',
      },
      keyframes: {
        'reveal-in': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'none' },
        },
        'drawer-in': {
          from: { opacity: '0', transform: 'translateY(-8px)' },
          to: { opacity: '1', transform: 'none' },
        },
        'page-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        reveal: 'reveal-in 360ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'drawer-in': 'drawer-in 240ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'page-in': 'page-in 240ms cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
} satisfies Config;
