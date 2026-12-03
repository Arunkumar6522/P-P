import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export", // static HTML in /out for Cloudflare Pages
  images: { unoptimized: true }, // next/image optimizer needs a server
  trailingSlash: true,
};

export default nextConfig;
