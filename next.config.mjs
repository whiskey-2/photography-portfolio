/** @type {import('next').NextConfig} */
const nextConfig = {
  // /admin and /admin/{file} are served from public/admin/* — Next's App
  // Router doesn't auto-rewrite the bare path to /admin/index.html.
  async rewrites() {
    return [
      { source: "/admin", destination: "/admin/index.html" },
      { source: "/admin/:path*", destination: "/admin/:path*" },
    ];
  },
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
