import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
      },
    ],
    domains: ['res.cloudinary.com'],
  },
  // Enable React strict mode
  reactStrictMode: true,
  // Configure webpack to handle Cloudinary
  webpack: (config) => {
    return config;
  },
  // Ensure proper module resolution
  experimental: {
    esmExternals: true,
  },
};

export default nextConfig;
