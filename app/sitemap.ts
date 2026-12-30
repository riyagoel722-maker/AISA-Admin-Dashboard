import type { MetadataRoute } from "next";
import { CATEGORY_ORDER, getSitemapPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

type Entry = MetadataRoute.Sitemap[number];

/**
 * Home, blog, each category that has articles, every published article, about, contact.
 * Policy pages are left out while they are noindex. Google ignores <priority> and
 * <changefreq>, so only <lastmod> is given, and only where the real date is known.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getSitemapPosts();
  const entry = (path: string, lastModified?: string): Entry => ({
    url: `${SITE_URL}${path}`,
    ...(lastModified ? { lastModified } : {}),
  });
  // ISO timestamps from the database sort correctly as text
  const latest = (list: typeof posts) => list.map((p) => p.updated_at).sort().at(-1);

  const categories = CATEGORY_ORDER.flatMap((slug) => {
    const inCategory = posts.filter((p) => p.categorySlug === slug);
    return inCategory.length ? [entry(`/blog?category=${slug}`, latest(inCategory))] : [];
  });

  return [
    entry("/", latest(posts)),
    entry("/blog", latest(posts)),
    ...categories,
    ...posts.map((p) => entry(`/blog/${p.slug}`, p.updated_at)),
    entry("/about"),
    entry("/contact"),
  ];
}
