import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data: copo-production.up.railway.app; font-src 'self'; connect-src 'self' copo-production.up.railway.app www.google-analytics.com;",
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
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
    value: 'camera=(), microphone=(), geolocation=()',
  },
  {
    key: 'Content-Security-Policy',
    value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data: copo-production.up.railway.app http://192.168.1.100:5000 http://localhost:5000; font-src 'self'; connect-src 'self' copo-production.up.railway.app www.google-analytics.com;",
  },
];

const nextConfig: NextConfig = {
  compress: true,

 /*
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },

  */

  images: {
    // vercel   unoptimized: false,
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200], 
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'backend-production-fef5.up.railway.app',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: '192.168.1.19',
        port: '5000',
        pathname: '/**',
      }
    ],
  },
  
  compiler: {
    removeConsole: process.env.NODE_ENV === "production", 
  },
};

export default nextConfig;