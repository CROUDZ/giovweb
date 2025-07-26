export function generateViewport() {
  return {
    viewport: {
      width: 'device-width',
      initialScale: 1,
    },
    // C’est ici qu’on place themeColor désormais :
    themeColor: [
      { media: '(prefers-color-scheme: light)', color: '#ffffff' },
      { media: '(prefers-color-scheme: dark)', color: '#111827' },
    ],
  };
}
