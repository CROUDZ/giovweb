import type { Viewport } from 'next';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0c0c0c' },
    { media: '(prefers-color-scheme: dark)', color: '#0c0c0c' },
  ],
};
