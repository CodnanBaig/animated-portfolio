import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  outputFileTracingRoot: process.cwd(),
  distDir: process.env.NEXT_DIST_DIR || ".next",
  turbopack: { root: process.cwd() },
  skipTrailingSlashRedirect: true,
  async redirects() {
    const legacyHosts = [
      "adnanbaigportfolio.netlify.app",
      "main--adnanbaigportfolio.netlify.app",
      "animated-portfolio-cyan-seven.vercel.app",
      "animated-portfolio-codnanbaigs-projects.vercel.app",
      "animated-portfolio-git-main-codnanbaigs-projects.vercel.app",
    ];
    return [
      {
        source: "/mart-fighter/:path*",
        destination: "https://martfighter.codnanbaig.com/:path*",
        permanent: true,
      },
      {
        source: "/lamartiniere3d/:path*",
        destination: "https://lamartiniere3d.codnanbaig.com/:path*",
        permanent: true,
      },
      ...legacyHosts.map((hostname) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: hostname.replaceAll(".", "\\.") }],
        destination: "https://codnanbaig.com/:path*",
        permanent: true,
      })),
    ];
  },
  async headers() {
    return [
      {
        source: "/support/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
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
