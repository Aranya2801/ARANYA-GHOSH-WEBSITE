// STATIC_EXPORT=1 builds a plain HTML copy of the site for GitHub Pages
// (see .github/workflows/pages.yml). BASE_PATH is the repo sub-path there.
const isStatic = process.env.STATIC_EXPORT === '1'
const basePath = process.env.BASE_PATH || ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isStatic ? { output: 'export', trailingSlash: true } : {}),
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_STATIC: isStatic ? '1' : '' },
  images: {
    unoptimized: isStatic,
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: 'avatars.githubusercontent.com' }],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
        ],
      },
    ]
  },
  async redirects() {
    return [
      { source: '/cv', destination: '/professional', permanent: false },
      { source: '/resume', destination: '/professional', permanent: false },
      {
        source: '/linkedin',
        destination: 'https://www.linkedin.com/in/aranya-ghosh-754188207/',
        permanent: false,
      },
      { source: '/github', destination: 'https://github.com/Aranya2801', permanent: false },
    ]
  },
}

// headers() and redirects() need a server, so GitHub Pages gets neither.
if (isStatic) {
  delete nextConfig.headers
  delete nextConfig.redirects
}

module.exports = nextConfig
