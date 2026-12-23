/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // GitHub Pages serves this project from /fcr; local development uses /.
  basePath: process.env.NODE_ENV === 'production' ? '/fcr' : '',
};

export default nextConfig;
