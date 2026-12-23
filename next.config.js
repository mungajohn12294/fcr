/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // If your repo URL is username.github.io/my-app, uncomment the line below:
   basePath: '/fcr',
};

export default nextConfig;
