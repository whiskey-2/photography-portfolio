/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // JPEG in, AVIF/WebP out — Vercel's on-demand edge transformer.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000, // immutable source images → 1-year variant cache
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    dangerouslyAllowSVG: false,
  },
};

export default nextConfig;
