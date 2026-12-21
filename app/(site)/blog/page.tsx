export const dynamic = "force-dynamic";
import Link from "next/link";
import type { Metadata } from "next";
import { getPublishedPosts, CATEGORIES, CATEGORY_ORDER, categoryName } from "@/lib/blog";
import ArticleCard from "@/components/site/ArticleCard";
import NewsletterStrip from "@/components/site/NewsletterStrip";

export const metadata: Metadata = {
  title: "Blog | AISA – AI Solutions & Automation",
  description: "The latest AI news, tool reviews, automation ideas and practical guides, newest first and organised by category.",
};

const Chevron = () => (<svg aria-hidden="true" className="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>);

export default async function BlogIndex({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const active = category && CATEGORIES[category] ? category : "all";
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
              <li><span aria-current="page">Blog</span></li>
            </ol>
          </nav>
          <div className="page-hero-text">
            <p className="eyebrow">The AISA Blog</p>
            <h1>Practical AI Insights for Smarter Work</h1>
            <p className="lead">The latest AI news, tool reviews, automation ideas and practical guides, newest first and organised by category.</p>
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
