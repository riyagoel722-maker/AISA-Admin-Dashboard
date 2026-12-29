export const dynamic = "force-dynamic";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPostBySlug, getSeo, getPublishedPosts, categoryName, formatDate } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import { authorJsonLd, getAuthorProfile } from "@/lib/author-profile";
import AuthorBio from "@/components/site/AuthorBio";
import ArticleCard from "@/components/site/ArticleCard";
import NewsletterStrip from "@/components/site/NewsletterStrip";

const Chevron = () => (<svg aria-hidden="true" className="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>);
const Author = () => (<svg aria-hidden="true" className="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>);
const Cal = () => (<svg aria-hidden="true" className="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v3" /><path d="M16 2v3" /><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /></svg>);
const Clock = () => (<svg aria-hidden="true" className="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>);
const Back = () => (<svg aria-hidden="true" className="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const [post, seo] = await Promise.all([getPostBySlug(slug), getSeo(slug)]);
  if (!post) return { title: "Not found | AISA" };
  const title = seo?.seo_title || `${post.title} | AISA`;
  const description = seo?.meta_description || post.excerpt || "";
  const url = `${SITE_URL}/blog/${post.slug}`;
  const images = post.banner
    ? [{ url: post.banner.url, alt: post.banner.alt, width: post.banner.width ?? undefined, height: post.banner.height ?? undefined }]
    : undefined;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, url, siteName: "AISA – AI Solutions & Automation", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const cat = post.categorySlug || "ai-tools-reviews";
  const name = categoryName(post.categorySlug);
  const profile = getAuthorProfile(post.author);

  // Related: same category, excluding this post
  const all = await getPublishedPosts();
  const related = all.filter((p) => p.slug !== post.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt || "",
    datePublished: post.published_at,
    dateModified: post.updated_at ?? post.published_at,
    author: authorJsonLd(post.author, SITE_URL),
    ...(post.banner && { image: [post.banner.url] }),
    publisher: { "@type": "Organization", name: "AISA – AI Solutions & Automation" },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article>
        <header className="page-hero article-header">
          <div className="bg-grid" aria-hidden="true"></div>
          <div className="container page-hero-inner">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><Link href="/">Home</Link><Chevron /></li>
                <li><Link href="/blog">Blog</Link><Chevron /></li>
                <li><Link href={`/blog?category=${cat}`}>{name}</Link><Chevron /></li>
                <li><span aria-current="page">{post.title}</span></li>
              </ol>
            </nav>
            <div className="article-heading">
              <Link className="badge" href={`/blog?category=${cat}`}>{name}</Link>
              <h1>{post.title}</h1>
              {post.excerpt && <p className="lead">{post.excerpt}</p>}
              <div className="meta">
                <span className="author"><Author /> {profile ? <Link href="/about">{post.author}</Link> : post.author}</span>
                <span><Cal /> <time dateTime={post.published_at ?? ""}>{formatDate(post.published_at)}</time></span>
                <span><Clock /> {post.reading_time ?? 1} min read</span>
              </div>
            </div>
          </div>
        </header>

        <div className="container article-main">
          {post.banner && (
            <div className="article-cover">
              <div className="cover" style={post.banner.width && post.banner.height ? { aspectRatio: `${post.banner.width} / ${post.banner.height}` } : undefined}>
                <img src={post.banner.url} alt={post.banner.alt} fetchPriority="high" />
              </div>
            </div>
          )}
          <div className="article-layout">
            <div className="article-content" style={{ gridColumn: "1 / -1" }}>
              <div className="article-body" dangerouslySetInnerHTML={{ __html: post.body || "" }} />
              {profile && <AuthorBio author={profile} />}
              <div className="article-nav">
                <Link className="text-link" href="/blog"><Back /> Back to all articles</Link>
                <Link className="text-link" href={`/blog?category=${cat}`}>More in {name}</Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="related" aria-labelledby="related-heading">
          <div className="container">
            <h2 id="related-heading">Keep reading</h2>
            <ul className="grid grid--3 cards-grid">
              {related.map((p) => <ArticleCard key={p.slug} post={p} />)}
            </ul>
          </div>
        </section>
      )}

      <NewsletterStrip />
    </main>
  );
}
