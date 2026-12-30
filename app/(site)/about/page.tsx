import Link from "next/link";
import type { Metadata } from "next";
import { SITE_AUTHOR, authorJsonLd } from "@/lib/author-profile";
import { CATEGORIES, CATEGORY_DESCRIPTIONS, CATEGORY_ORDER } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import AuthorPhoto from "@/components/site/AuthorPhoto";

const title = "About | AISA – AI Solutions & Automation";
const description = `AISA is written by ${SITE_AUTHOR.name}, a developer who builds automations. Who is behind the site and what it covers.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: { type: "profile", title, description, url: `${SITE_URL}/about`, siteName: "AISA – AI Solutions & Automation" },
};

export default function AboutPage() {
  const author = SITE_AUTHOR;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/about`,
    mainEntity: authorJsonLd(author.name, SITE_URL),
  };

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="page-hero">
        <div className="bg-grid" aria-hidden="true"></div>
        <div className="container page-hero-inner about-hero">
          <AuthorPhoto name={author.name} photo={author.photo} size={176} />
          <div className="page-hero-text">
            <p className="eyebrow">About AISA</p>
            <h1>Hi, I&apos;m {author.name}.</h1>
            <p className="lead">I&apos;m a developer who builds automations. I write AISA to help people choose AI tools, understand what they cost and put them to work.</p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="background-heading">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title" id="background-heading">Who writes this site</h2>
            {author.background.map((p) => <p className="section-intro" key={p}>{p}</p>)}
            {author.links.length > 0 && (
              <ul className="author-links">
                {author.links.map((l) => <li key={l.url}><a className="text-link" href={l.url} rel="me noopener">{l.label}</a></li>)}
              </ul>
            )}
          </div>
        </div>
      </section>

      <section className="section section--mist" aria-labelledby="covers-heading">
        <div className="container">
          <h2 className="section-title" id="covers-heading">What AISA covers</h2>
          <ul className="grid grid--3 about-topics">
            {CATEGORY_ORDER.map((slug) => (
              <li key={slug}>
                <h3><Link href={`/blog?category=${slug}`}>{CATEGORIES[slug]}</Link></h3>
                <p>{CATEGORY_DESCRIPTIONS[slug]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section about-contact" aria-labelledby="contact-heading">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title" id="contact-heading">Get in touch</h2>
            <p className="section-intro">Spotted a mistake, or have a question about automating something? Send me a message.</p>
            <div className="actions">
              <Link className="btn btn--primary" href="/contact">Contact Us</Link>
              <Link className="btn btn--secondary" href="/blog">Read the articles</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
