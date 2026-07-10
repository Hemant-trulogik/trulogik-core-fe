import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    // Static export has no server, so Next's on-demand image optimization
    // API is unavailable. Static <Image> imports still get width/height and
    // blur placeholders generated at build time regardless.
    unoptimized: true,
  },
  reactStrictMode: true,
};

export default nextConfig;
