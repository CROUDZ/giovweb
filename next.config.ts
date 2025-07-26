import path from 'path'
import type { NextConfig } from 'next'
import withBundleAnalyzer from '@next/bundle-analyzer'

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },

  // ⚠️ Ta config Webpack restera pour Webpack, mais Turbopack l’ignore
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      issuer: /\.[jt]sx?$/,
      use: ['@svgr/webpack'],
    })
    return config
  },

  // 👇 CONFIGURATION TURBOPACK
  turbopack: {
    rules: {
      // tous les imports *.svg passent par SVGR
      '*.svg': {
        loaders: [
          {
            loader: '@svgr/webpack',
            options: {
              // active la prop `icon` pour générer un composant dimensionnable
              icon: true,
            },
          },
        ],
        // le module de sortie est un JS/JSX exportant le composant
        as: '*.js',
      },
    },
    resolveAlias: {
      // si besoin d’alias…
    },
    resolveExtensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
  },
}

// on wrap le config si besoin de bundle-analyzer
export default withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
})(nextConfig)
