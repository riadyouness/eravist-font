import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  compress: true,
  images: {
    // استخدم 'custom' مع تحديد الملف بشكل صحيح
    loader: 'custom',
    // تأكد أن المسار يبدأ من جذر المشروع (root)
    loaderFile: './app/cloudinaryLoader.tsx', 
    
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com', pathname: '/**' },
      { protocol: 'http', hostname: '192.168.1.100', port: '5000', pathname: '/**' },
      { protocol: 'https', hostname: 'backend-production-fef5.up.railway.app', pathname: '/**' }
    ],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  reactStrictMode: true,
};

export default nextConfig;