export const dynamic = "force-dynamic";
import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/blog";
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://aisolutionsandautomation.com";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/blog`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE}/contact`, changeFrequency: "yearly", priority: 0.5 },
  ];
  const postPages: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${SITE}/blog/${p.slug}`,
    lastModified: p.published_at ? new Date(p.published_at) : undefined,
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  return [...staticPages, ...postPages];
}
