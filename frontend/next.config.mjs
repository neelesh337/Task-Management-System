/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@hello-pangea/dnd'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.dicebear.com',
      },
    ],
  },
};

export default nextConfig;
