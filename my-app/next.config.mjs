/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // No ESLint config is set up in this project yet.
    ignoreDuringBuilds: true,
  },
  images: {
    // Serve resized AVIF/WebP instead of multi-MB originals (Vercel image optimisation).
    formats: ["image/avif", "image/webp"],
  },
}

export default nextConfig
