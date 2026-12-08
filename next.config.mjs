import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig = {
  typedRoutes: false,
  outputFileTracingRoot: projectRoot,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
  async redirects() {
    return [
      // Legacy static HTML paths from the pre-Next.js site (GSC 404s as of 2026-12-08)
      { source: '/pages/market-analysis.html', destination: '/market-analysis', permanent: true },
      { source: '/pages/communities.html', destination: '/communities', permanent: true },
      { source: '/pages/search.html', destination: '/search', permanent: true },
      { source: '/pages/investment.html', destination: '/investment', permanent: true },
      { source: '/pages/about.html', destination: '/about', permanent: true },

      // Other page redirects (middleware handles www/HTTP redirects)
      { source: '/communities/casa-blanca', destination: '/communities', permanent: true },
      { source: '/communities/villa-rosa', destination: '/communities', permanent: true },
      { source: '/communities/monterosa', destination: '/communities/monterossa', permanent: true },
      {
        source: '/market',
        destination: '/market-reports',
        permanent: true,
      },
      {
        source: '/communities/img_0738',
        destination: '/communities/img-0738',
        permanent: true,
      },
      {
        source: '/map',
        destination: '/communities',
        permanent: true,
      },
      {
        source: '/communities/summerlin-park',
        destination: '/communities',
        permanent: true,
      },
      {
        source: '/blog/:page(\\d+)',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/amenities',
        destination: '/community-guide',
        permanent: true,
      },
      {
        source: '/communities/red-rock',
        destination: '/communities',
        permanent: true,
      },
      {
        source: '/communities/macdonald-highlands',
        destination: '/communities',
        permanent: true,
      },
      {
        source: '/communities/southern-highlands',
        destination: '/communities',
        permanent: true,
      },
      {
        source: '/communities/summerlin-west',
        destination: '/communities/vistas',
        permanent: true,
      },
      {
        source: '/communities/canyon-ridge',
        destination: '/communities',
        permanent: true,
      },
      {
        source: '/communities/img-0737',
        destination: '/communities/barrington',
        permanent: true,
      },
      {
        source: '/communities/img-0738',
        destination: '/communities/kingwood',
        permanent: true,
      },
      {
        source: '/communities/img-0739',
        destination: '/communities/santalina',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(self), payment=(), usb=(), magnetometer=(), gyroscope=(), speaker=()',
          },
          {
            // frame-src: RealScout uses widget.realscout.com + *.realscout.com (agent iframes); Calendly uses calendly.com iframes + assets.calendly.com script
            // script-src: Calendly widget.js loads from assets.calendly.com
            key: 'Content-Security-Policy',
            value:
              "default-src 'self'; " +
              "base-uri 'self'; " +
              "frame-ancestors 'self' https://vercel.com https://*.vercel.com; " +
              "object-src 'none'; " +
              "script-src https://widgetbe.com https://*.widgetbe.com 'self' 'unsafe-inline' 'unsafe-eval' https://em.realscout.com https://www.realscout.com https://assets.calendly.com https://maps.googleapis.com https://maps.gstatic.com; " +
              "connect-src https://widgetbe.com https://*.widgetbe.com 'self' https://em.realscout.com https://www.realscout.com https://calendly.com https://*.calendly.com https:; " +
              "img-src https://widgetbe.com https://*.widgetbe.com 'self' data: blob: https:; " +
              "style-src 'self' 'unsafe-inline' https:; " +
              "font-src 'self' data: https:; " +
              "frame-src https://widgetbe.com https://*.widgetbe.com 'self' https://www.google.com https://maps.google.com https://www.youtube.com https://player.vimeo.com " +
              "https://em.realscout.com https://www.realscout.com https://widget.realscout.com https://*.realscout.com " +
              "https://calendly.com https://*.calendly.com https://assets.calendly.com;",
          },
        ],
      },
    ]
  },
};

export default nextConfig; 