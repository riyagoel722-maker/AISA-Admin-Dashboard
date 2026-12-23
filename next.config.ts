import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Supabase Storage is the image host; add your project ref below after setup.
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co" },
    ],
  },
  // Redirects managed in the CMS are served at runtime by middleware.ts
  // (see lib/redirects). next.config redirects are for build-time/static ones.
  // Put <title>, canonical and robots tags in <head> for every visitor instead of
  // streaming them into <body>, where crawlers can ignore them.
  htmlLimitedBots: /.*/,
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
