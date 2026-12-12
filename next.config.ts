import type { NextConfig } from "next";

const instagramToken = process.env.INSTAGRAM_ACCESS_TOKEN?.trim() ?? "";
const isInstagramEnabled =
  instagramToken.length > 0 &&
  !/^(your_|token_|placeholder|changeme|xxx)/i.test(instagramToken);

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_INSTAGRAM_ENABLED: isInstagramEnabled ? "true" : "false",
  },
  images: {
    domains: ["avatars.githubusercontent.com"],
  },
};

export default nextConfig;
