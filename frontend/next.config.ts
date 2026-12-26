import type { NextConfig } from "next";

const portfolioApiUrl = (
  process.env.PORTFOLIO_API_URL ?? "http://127.0.0.1:8000"
).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: `${portfolioApiUrl}/api/v1/:path*`,
      },
    ];
  },
};

export default nextConfig;
