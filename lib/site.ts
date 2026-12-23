const configured = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.aisolutionsandautomation.com").replace(/\/+$/, "");

/**
 * The public address for canonical tags, the sitemap and robots.txt.
 *
 * The host redirects aisolutionsandautomation.com to www, so search engines must
 * be given the www address. Otherwise every sitemap entry is a redirect and every
 * canonical tag points back at one. The bare domain is corrected here in case
 * NEXT_PUBLIC_SITE_URL is still set to it.
 */
export const SITE_URL = configured.replace(/^https?:\/\/aisolutionsandautomation\.com$/, "https://www.aisolutionsandautomation.com");
