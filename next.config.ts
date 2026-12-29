import type { NextConfig } from "next";

// Addresses from the old static site that Google and old links still use, and the
// page each one became. Query strings such as ?category= are carried over.
const oldPages: Record<string, string> = {
  "/index.html": "/",
  "/blog/index.html": "/blog",
  "/contact/index.html": "/contact",
  "/privacy-policy.html": "/privacy-policy",
  "/terms-and-conditions.html": "/terms-and-conditions",
  "/disclaimer.html": "/disclaimer",
  "/cookie-policy.html": "/cookie-policy",
};

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(oldPages).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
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
