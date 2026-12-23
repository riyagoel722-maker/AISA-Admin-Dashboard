export const dynamic = "force-dynamic";
import Link from "next/link";
import type { Metadata } from "next";
import { getPublishedPosts, CATEGORIES, CATEGORY_DESCRIPTIONS, CATEGORY_ORDER, categoryName } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import ArticleCard from "@/components/site/ArticleCard";
import NewsletterStrip from "@/components/site/NewsletterStrip";

type Props = { searchParams: Promise<{ category?: string }> };

const activeCategory = (category?: string) => (category && Object.hasOwn(CATEGORIES, category) ? category : "all");

// Each category is a page of its own for search engines: own title, description and canonical address.
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const active = activeCategory((await searchParams).category);
  if (active === "all") {
    return {
      title: "Blog | AISA – AI Solutions & Automation",
      description: "The latest AI news, tool reviews, automation ideas and practical guides, newest first and organised by category.",
      alternates: { canonical: `${SITE_URL}/blog` },
    };
  }
  const posts = await getPublishedPosts(active);
  return {
    title: `${categoryName(active)} | AISA Blog`,
    description: CATEGORY_DESCRIPTIONS[active],
    alternates: { canonical: `${SITE_URL}/blog?category=${active}` },
    // Nothing to index until the category has an article
    ...(posts.length === 0 && { robots: { index: false, follow: true } }),
  };
}

const Chevron = () => (<svg aria-hidden="true" className="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>);

export default async function BlogIndex({ searchParams }: Props) {
  const active = activeCategory((await searchParams).category);
  const posts = await getPublishedPosts(active === "all" ? undefined : active);

  return (
    <main id="main">
      <section className="page-hero">
        <div className="bg-grid" aria-hidden="true"></div>
        <div className="glow" aria-hidden="true"></div>
        <div className="container page-hero-inner">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link><Chevron /></li>
              {active === "all" ? (
                <li><span aria-current="page">Blog</span></li>
              ) : (
                <>
                  <li><Link href="/blog">Blog</Link><Chevron /></li>
                  <li><span aria-current="page">{categoryName(active)}</span></li>
                </>
              )}
            </ol>
          </nav>
          <div className="page-hero-text">
            <p className="eyebrow">The AISA Blog</p>
            <h1>{active === "all" ? "Practical AI Insights for Smarter Work" : categoryName(active)}</h1>
            <p className="lead">{active === "all" ? "The latest AI news, tool reviews, automation ideas and practical guides, newest first and organised by category." : CATEGORY_DESCRIPTIONS[active]}</p>
          </div>
        </div>
      </section>

      <div className="container blog-main">
        <div className="blog-tools">
          <div className="filter-row" role="group" aria-label="Filter by category">
            <Link className="filter-chip" href="/blog" aria-pressed={active === "all"} style={active === "all" ? chipActive : undefined}>All articles</Link>
            {CATEGORY_ORDER.map((slug) => (
              <Link key={slug} className="filter-chip" href={`/blog?category=${slug}`} aria-pressed={active === slug} style={active === slug ? chipActive : undefined}>
                {categoryName(slug)}
              </Link>
            ))}
          </div>
        </div>

        <div id="blog-results" style={{ marginTop: 32 }}>
          {posts.length === 0 ? (
            <p className="empty-note" style={{ marginTop: 24 }}>
              {active === "all" ? "New articles are on the way." : "No articles in this category yet."}
            </p>
          ) : (
            <ul className="grid grid--3 cards-grid">
              {posts.map((p) => <ArticleCard key={p.slug} post={p} />)}
            </ul>
          )}
        </div>
      </div>

      <NewsletterStrip />
    </main>
  );
}

const chipActive = { background: "var(--royal, #1B3B8F)", color: "#fff", borderColor: "transparent" } as const;
