import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_INSTAGRAM_ENABLED: process.env.INSTAGRAM_ACCESS_TOKEN?.trim()
      ? "true"
      : "false",
  },
  images: {
    domains: ["avatars.githubusercontent.com"],
  },
};

export default nextConfig;
