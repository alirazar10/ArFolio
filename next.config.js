/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable X-Powered-By header for security
  poweredByHeader: false,

  // Lets a phone on the same Wi-Fi run the dev server's scripts (dev only)
  allowedDevOrigins: ["192.168.*.*"],

  // Enable compression
  compress: true,

  // Image optimization settings
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
    // Enable modern image formats
    formats: ["image/avif", "image/webp"],
  },

  // Enable React Compiler for better performance
  reactCompiler: true,

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // The preview site is a copy, so keep it out of search results. Don't block
        // it in robots.txt instead: crawlers have to load a page to see this.
        source: "/:path*",
        has: [{ type: "host", value: "dev\\.imali\\.dev" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

module.exports = nextConfig;
