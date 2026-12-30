import { createClient } from "@/lib/supabase/server";
import { mediaUrl } from "@/lib/media";
import { displayAuthor } from "@/lib/author-profile";

export interface Category { slug: string; name: string; }

export const CATEGORIES: Record<string, string> = {
  "ai-news-trends": "AI News & Trends",
  "ai-tools-reviews": "AI Tools & Reviews",
  "business-automation": "Business Automation",
  "ai-for-marketing": "AI for Marketing",
  "productivity-workflows": "Productivity & Workflows",
  "ai-guides-tutorials": "AI Guides & Tutorials",
};

export const CATEGORY_ORDER = Object.keys(CATEGORIES);

/** Introductions shown on the category pages and used as their meta descriptions. */
export const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  "ai-news-trends": "Evidence-based coverage of AI releases, company announcements and industry developments, with confirmed facts kept separate from speculation.",
  "ai-tools-reviews": "Reviews, comparisons and practical assessments of AI tools and software for businesses and professionals.",
  "business-automation": "Ways to automate repetitive tasks, connect business applications and simplify everyday workflows.",
  "ai-for-marketing": "How marketers and content teams can use AI for research, content, campaigns and reporting, responsibly.",
  "productivity-workflows": "Practical workflows that help individuals and teams use AI to save time and work more effectively.",
  "ai-guides-tutorials": "Step-by-step guides and plain-English explainers for people learning to use AI at work.",
};

export function categoryName(slug?: string | null): string {
  return (slug && CATEGORIES[slug]) || "Insights";
}

export function formatDate(d?: string | null): string {
  if (!d) return "";
  const dt = new Date(d);
  return dt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export interface Banner { url: string; alt: string; width: number | null; height: number | null; }

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string | null;
  body: string | null;
  published_at: string | null;
  updated_at: string | null;
  reading_time: number | null;
  categorySlug: string | null;
  author: string;
  banner: Banner | null;
}

type Row = {
  slug: string; title: string; excerpt: string | null; body?: string | null;
  published_at: string | null; updated_at?: string | null; reading_time: number | null;
  post_categories?: { categories: { slug: string } | null }[];
  author_name?: string | null;
  featured_image?: { storage_path: string; alt_text: string | null; width: number | null; height: number | null } | null;
};

const BANNER = "featured_image:media(storage_path, alt_text, width, height)";

function toPost(r: Row): BlogPost {
  const image = r.featured_image;
  return {
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt,
    body: r.body ?? null,
    published_at: r.published_at,
    updated_at: r.updated_at ?? null,
    reading_time: r.reading_time,
    categorySlug: r.post_categories?.[0]?.categories?.slug ?? null,
    author: displayAuthor(r.author_name),
    banner: image ? { url: mediaUrl(image.storage_path), alt: image.alt_text ?? "", width: image.width, height: image.height } : null,
  };
}

/** All published posts, newest first, optionally filtered by category. */
export async function getPublishedPosts(categorySlug?: string): Promise<BlogPost[]> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return [];
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("posts")
      .select(`slug, title, excerpt, published_at, reading_time, post_categories(categories(slug)), ${BANNER}`)
      .eq("status", "published")
      .order("published_at", { ascending: false });
    let posts = ((data as unknown as Row[]) ?? []).map(toPost);
    if (categorySlug) posts = posts.filter((p) => p.categorySlug === categorySlug);
    return posts;
  } catch {
    return [];
  }
}

/**
 * Address and last-changed date of every published post, newest first.
 * Unlike the page queries this throws when the database can't be read: search
 * engines retry a failed sitemap, but would take an empty one at face value.
 */
export async function getSitemapPosts(): Promise<{ slug: string; categorySlug: string | null; updated_at: string }[]> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("slug, updated_at, post_categories(categories(slug))")
    .eq("status", "published")
    .order("published_at", { ascending: false });
  if (error) throw new Error(`Sitemap: could not load posts: ${error.message}`);
  return (data as unknown as (Pick<Row, "slug" | "post_categories"> & { updated_at: string })[]).map((r) => ({
    slug: r.slug,
    updated_at: r.updated_at,
    categorySlug: r.post_categories?.[0]?.categories?.slug ?? null,
  }));
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return null;
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("posts")
      .select(`*, post_categories(categories(slug)), ${BANNER}`)
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();
    return data ? toPost(data as unknown as Row) : null;
  } catch {
    return null;
  }
}

function escHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Server-rendered card markup matching the static site's cardHtml(), for injection into static HTML. */
export function cardHtmlString(post: BlogPost): string {
  const cat = post.categorySlug || "ai-tools-reviews";
  const name = categoryName(post.categorySlug);
  const cal = `<svg aria-hidden="true" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/></svg>`;
  const clock = `<svg aria-hidden="true" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`;
  const arrow = `<svg aria-hidden="true" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
  const spark = `<svg aria-hidden="true" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44"/></svg>`;
  const cover = post.banner
    ? `<div class="cover"><img src="${escHtml(post.banner.url)}" alt="${escHtml(post.banner.alt)}" loading="lazy"></div>`
    : `<div class="cover cover--${cat}" role="img" aria-label="${escHtml(name)} illustration"><div class="bg-grid bg-grid--dark" aria-hidden="true"></div><svg class="cover-art" aria-hidden="true" viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.2"><circle cx="330" cy="40" r="90"/><circle cx="330" cy="40" r="140"/><path d="M0 180 H120 L160 140 H260"/><path d="M40 225 V200 H200"/></g><g fill="#5cb6f0"><circle cx="160" cy="140" r="3.5"/><circle cx="260" cy="140" r="3.5"/><circle cx="200" cy="200" r="3.5"/></g></svg><div class="cover-icon"><span>${spark}</span></div></div>`;
  return `<li><article class="article-card">${cover}<div class="article-card-body"><div><a class="badge" href="/blog?category=${cat}">${escHtml(name)}</a></div><h3><a class="stretched" href="/blog/${post.slug}">${escHtml(post.title)}</a></h3>${post.excerpt ? `<p class="excerpt">${escHtml(post.excerpt)}</p>` : ""}<div class="card-foot"><div class="meta"><span>${cal}<time datetime="${post.published_at ?? ""}">${formatDate(post.published_at)}</time></span><span>${clock}${post.reading_time ?? 1} min read</span></div><span class="read-more" aria-hidden="true">Read More ${arrow}</span></div></div></article></li>`;
}

export async function getSeo(slug: string) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return null;
  try {
    const supabase = await createClient();
    const { data: post } = await supabase.from("posts").select("id").eq("slug", slug).maybeSingle();
    if (!post) return null;
    const { data } = await supabase
      .from("seo_meta")
      .select("seo_title, meta_description")
      .eq("target_type", "post")
      .eq("target_id", (post as { id: string }).id)
      .maybeSingle();
    return data as { seo_title: string | null; meta_description: string | null } | null;
  } catch {
    return null;
  }
}
