import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  outputFileTracingRoot: process.cwd(),
  distDir: process.env.NEXT_DIST_DIR || ".next",
  turbopack: { root: process.cwd() },
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      {
        source: "/streetfighter/",
        destination: "https://mart-fighter.vercel.app/",
      },
      {
        source: "/streetfighter/:path*",
        destination: "https://mart-fighter.vercel.app/:path*",
      },
      {
        source: "/lamartiniere3d/",
        destination: "https://la-martiniere-lucknow.vercel.app/",
      },
      {
        source: "/lamartiniere3d/:path*",
        destination: "https://la-martiniere-lucknow.vercel.app/:path*",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/Adnan_Baig_Resume.pdf",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="Adnan_Baig_Resume.pdf"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
