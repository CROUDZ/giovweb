// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx,js,jsx}',
    './src/components/**/*.{ts,tsx,js,jsx}',
    './src/sections/**/*.{ts,tsx,js,jsx}',
    './src/styles/**/*.{ts,tsx,js,jsx,css}',
  ],

  theme: {
    extend: {
      screens: {
        '2xs': '320px',   // Très petits téléphones
        xs: '480px',      // Petits téléphones
        sm: '640px',      // Standard Tailwind
        md: '768px',      // Tablettes
        lg: '1024px',     // Desktop
        xl: '1280px',
        '2xl': '1536px',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },

    },
  },
  plugins: [],
};

export default config;
