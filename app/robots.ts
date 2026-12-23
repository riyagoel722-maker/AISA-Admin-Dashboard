import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// /admin and /login are kept out of search by the noindex header in middleware.ts.
// Blocking them here would hide that header from search engines.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
