import Link from "next/link";
import type { Metadata } from "next";
import { SITE_AUTHOR } from "@/lib/author-profile";
import { CATEGORIES, CATEGORY_DESCRIPTIONS, CATEGORY_ORDER } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import AuthorBio from "@/components/site/AuthorBio";

const title = "About AISA – AI Solutions & Automation";
const description = "AISA is an online publication that makes AI and business automation easier to understand and use. What it covers, who it is for and the team behind it.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: { type: "website", title, description, url: `${SITE_URL}/about`, siteName: "AISA – AI Solutions & Automation" },
};

const AUDIENCE = [
  { name: "Small Business Owners", text: "Working out which tasks are worth automating, and what the tools will cost." },
  { name: "Marketers and Creators", text: "Using AI for research, content, campaigns and reporting." },
  { name: "Freelancers and Professionals", text: "Looking for tools and workflows that save time on everyday work." },
  { name: "Students and Educators", text: "Learning how AI works, without the jargon." },
];

const APPROACH = [
  { name: "Practical First", text: "We focus on what you can do with AI at work, not on technology for its own sake." },
  { name: "Plain English", text: "Our articles are written for people without a technical background." },
  { name: "Clear About Costs", text: "We look at what tools charge, including free plans and extra fees, because price often decides what's worth using." },
];

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${SITE_URL}/about`,
    name: title,
    description,
    mainEntity: {
      "@type": "Organization",
      name: "AISA – AI Solutions & Automation",
      alternateName: "AISA",
      url: SITE_URL,
      logo: `${SITE_URL}/assets/brand/aisa-app-icon-192.png`,
    },
  };

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="page-hero">
        <div className="bg-grid" aria-hidden="true"></div>
        <div className="container page-hero-inner">
          <div className="page-hero-text">
            <p className="eyebrow">About AISA</p>
            <h1>Making AI Easier to Understand and Put to Work</h1>
            <p className="lead">AISA, short for AI Solutions &amp; Automation, is an online publication about AI tools, new AI models and business automation.</p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="why-heading">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title" id="why-heading">Why AISA Exists</h2>
            <p className="section-intro">Artificial intelligence is changing how businesses operate, but it can be hard to know where to start. New tools and models appear all the time, and it isn&apos;t always clear what they do, what they cost or whether you need them.</p>
            <p className="section-intro">AISA helps with that. We publish guides, explainers and cost breakdowns that help people and businesses find smarter ways to work.</p>
          </div>
          <ul className="grid grid--3 about-topics">
            {APPROACH.map((a) => <li key={a.name}><h3>{a.name}</h3><p>{a.text}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="section section--mist" aria-labelledby="covers-heading">
        <div className="container">
          <h2 className="section-title" id="covers-heading">What We Cover</h2>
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

      <section className="section" aria-labelledby="audience-heading">
        <div className="container">
          <h2 className="section-title" id="audience-heading">Who It&apos;s For</h2>
          <ul className="grid about-topics about-audience">
            {AUDIENCE.map((a) => <li key={a.name}><h3>{a.name}</h3><p>{a.text}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="section section--mist about-author" id="author" aria-labelledby="author-heading">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title" id="author-heading">About Our Team</h2>
            <p className="section-intro">The AISA team brings together automation development and clear, practical writing. We write for people who want to use AI at work, so we focus on what a tool does, what it costs and where it helps. If something we&apos;ve published is wrong or out of date, please <Link className="text-link" href="/contact">tell us</Link>.</p>
          </div>
          <AuthorBio name={SITE_AUTHOR.name} linkToAbout={false} />
        </div>
      </section>

      <section className="section about-contact" aria-labelledby="contact-heading">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title" id="contact-heading">Get in Touch</h2>
            <p className="section-intro">Spotted a mistake, have a question, or want to suggest a topic? Send us a message.</p>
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
