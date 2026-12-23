const configured = (process.env.NEXT_PUBLIC_SITE_URL || "https://aisolutionsandautomation.com").replace(/\/+$/, "");

/**
 * The public address for canonical tags, the sitemap and robots.txt.
 *
 * The site lives at the bare domain and the host redirects www to it, so search
 * engines must be given the address without www. Otherwise every sitemap entry is
 * a redirect and every canonical tag points back at one. A www address is corrected
 * here in case NEXT_PUBLIC_SITE_URL is still set to it.
 */
export const SITE_URL = configured.replace(/^https?:\/\/www\.aisolutionsandautomation\.com$/, "https://aisolutionsandautomation.com");
