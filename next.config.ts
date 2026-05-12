import type { NextConfig } from 'next'
import path from 'path'

const nextConfig: NextConfig = {
  // Image optimization
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: '**.cloudinary.com',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
      {
        protocol: 'https',
        hostname: '**.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
      },
    ],
    // Optimize image loading
    formats: ['image/avif', 'image/webp'],
    // Responsive image sizes for optimization
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Enable SWC minification for faster builds (enabled by default in Next.js 13+)
  // swcMinify: true, // Removed: already enabled by default

  // Compress static assets
  compress: true,

  // Disable source maps in production for smaller bundle
  productionBrowserSourceMaps: false,

  turbopack: {
    root: path.join(__dirname),
  },

  // Optimize bundle size
  webpack: (config) => {
    // Tree-shaking configuration
    config.optimization.sideEffects = true
    return config
  },

  // Enable incremental static regeneration
  staticPageGenerationTimeout: 120,
}

export default nextConfig



