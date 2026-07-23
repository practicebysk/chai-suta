/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Allow Cloudinary + common CDN hosts for next/image optimization.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
  // Keep the build resilient: type/lint errors are surfaced in CI, not blocking local builds.
  eslint: {
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;