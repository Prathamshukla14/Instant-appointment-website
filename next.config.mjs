/** @type {import('next').NextConfig} */

// Security headers sent on every response. A full script-src CSP is not set because the
// site embeds LeadConnector (booking), Google Drive (videos) and optionally GA4; the
// directives below are safe with all of them.
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

// Long cache for static images in /public. Change a file's name when you replace it.
const assetCache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];

const nextConfig = {
  // Produces .next/standalone with a self-contained Node server.
  // Ideal for running on EC2 behind Nginx + PM2 (no Vercel needed).
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/logo/:path*", headers: assetCache },
      { source: "/thumbs/:path*", headers: assetCache },
      { source: "/founder.webp", headers: assetCache },
      { source: "/favicon.ico", headers: assetCache },
    ];
  },
  async redirects() {
    // Old PNG thumbnails were replaced by WebP versions.
    return ["brady", "Brady", "joshua", "ken", "shane"].map((n) => ({
      source: `/thumbs/${n}.png`, destination: `/thumbs/${n.toLowerCase()}.webp`, permanent: true,
    }));
  },
};

export default nextConfig;
