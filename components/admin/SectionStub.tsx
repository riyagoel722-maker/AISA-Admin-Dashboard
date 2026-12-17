import { Sparkles } from "lucide-react";

interface Section {
  title: string;
  description: string;
  phase: number;
  features: string[];
}

export const SECTIONS: Record<string, Section> = {
  pages: {
    title: "Pages",
    description: "Create and manage static pages (Home, About, Services, legal) with templates, SEO and scheduling.",
    phase: 2,
    features: ["Create / edit / duplicate pages", "Page templates", "Draft & publish workflow", "Per-page SEO", "Edit homepage sections"],
  },
  media: {
    title: "Media Library",
    description: "Upload and organize images, PDFs and documents, stored in Supabase Storage.",
    phase: 2,
    features: ["Drag-and-drop upload (WebP, PNG, JPG, SVG, PDF)", "Grid & list views", "Alt text, title, caption", "Folders / collections", "Copy URL, replace, delete"],
  },
  categories: {
    title: "Categories",
    description: "Organize posts into categories with descriptions, slugs, parent/child nesting and SEO.",
    phase: 2,
    features: ["Add / edit / delete", "Parent & child categories", "Category slugs & descriptions", "Per-category SEO"],
  },
  tags: {
    title: "Tags",
    description: "Manage post tags used for search and related-article suggestions.",
    phase: 2,
    features: ["Add / edit / delete", "Tag slugs & descriptions", "Per-tag SEO"],
  },
  comments: {
    title: "Comments",
    description: "Moderate reader comments with spam protection and rate limiting.",
    phase: 4,
    features: ["Approve / reject / spam / delete", "Threaded replies", "Rate limiting & honeypot", "Search & bulk actions"],
  },
  seo: {
    title: "SEO Manager",
    description: "Site-wide SEO: analysis, schema, sitemap, robots.txt and redirects (Yoast/Rank Math-inspired).",
    phase: 3,
    features: ["Rule-based content analysis & scoring", "JSON-LD schema generator", "Dynamic sitemap & robots.txt", "Redirect manager (true 301/302)", "Internal-linking & broken-link tools"],
  },
  appearance: {
    title: "Appearance",
    description: "Edit the live site's header, footer, homepage sections and global brand settings — without touching the design.",
    phase: 4,
    features: ["Header & footer content", "Homepage hero & sections", "Brand colors & typography", "Social links & contact info"],
  },
  menus: {
    title: "Navigation Menus",
    description: "Drag-and-drop header and footer menu builder that reflects on the live site.",
    phase: 4,
    features: ["Add / reorder / nest items", "Custom links & page links", "Dropdown menus", "Separate header & footer menus"],
  },
  users: {
    title: "Users",
    description: "Invite team members and manage roles. Permissions are enforced by database RLS, not just the UI.",
    phase: 4,
    features: ["Invite users (no public sign-up)", "Roles: Admin / Editor / Author / Contributor", "Account status", "Activity logs"],
  },
  analytics: {
    title: "Analytics",
    description: "Google Analytics 4 and Search Console data via official OAuth APIs. No fake numbers, ever.",
    phase: 5,
    features: ["GA4: users, sessions, traffic sources", "Search Console: clicks, impressions, CTR, position", "Top pages & queries", "Clear connect screen until configured"],
  },
  integrations: {
    title: "Integrations",
    description: "Connect GA4, Search Console, AdSense, Tag Manager and email tools. Keys stay server-side.",
    phase: 5,
    features: ["Modular connector architecture", "Google services & email platforms", "Server-side secret handling"],
  },
  tools: {
    title: "Tools",
    description: "Import/export, backups, sitemap generator, link checker, SEO audit and site health.",
    phase: 5,
    features: ["Content import / export", "Website backup / export", "Broken-link & redirect checker", "SEO audit & health check", "Activity logs"],
  },
  settings: {
    title: "Settings",
    description: "General, Writing, Reading, Discussion, Permalinks and Privacy settings.",
    phase: 4,
    features: ["Site title, tagline, timezone", "Default category & author", "Homepage & posts-per-page", "Comment & moderation rules", "Permalink structure"],
  },
  newsletter: {
    title: "Newsletter",
    description: "Collect and manage subscribers and send broadcasts to your audience.",
    phase: 4,
    features: ["Subscriber list", "Double opt-in", "Broadcasts / campaigns", "Brevo / MailerLite sync"],
  },
  forms: {
    title: "Forms",
    description: "Contact-form submissions captured from the live site, with spam protection.",
    phase: 4,
    features: ["Contact submissions inbox", "Spam / honeypot protection", "Email routing (Resend)", "Export submissions"],
  },
  security: {
    title: "Security",
    description: "Access control, audit trail and backups — the equivalent of a security plugin, built in.",
    phase: 5,
    features: ["Roles & RLS policies", "Activity / audit log", "Login attempt limiting", "Database backups / export"],
  },
  performance: {
    title: "Performance",
    description: "Caching, revalidation and image optimization for a fast site.",
    phase: 5,
    features: ["Static cache & ISR revalidation", "Image optimization (WebP)", "Lazy loading", "Cache purge on publish"],
  },
};

export default function SectionStub({ id }: { id: keyof typeof SECTIONS }) {
  const s = SECTIONS[id];
  return (
    <div style={{ maxWidth: 760 }}>
      <h1 className="page-title">{s.title}</h1>
      <p style={{ color: "var(--muted)", marginBottom: 16 }}>{s.description}</p>

      <section className="postbox">
        <div className="pb-h"><h2>Planned for Phase {s.phase}</h2></div>
        <div className="pb-b">
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 14 }}>
            <span style={{ width: 34, height: 34, borderRadius: 4, display: "grid", placeItems: "center", background: "#f0f6fc", color: "var(--blue)", flex: "0 0 34px" }}>
              <Sparkles size={17} />
            </span>
            <p style={{ color: "var(--body)", lineHeight: 1.6 }}>
              The route, layout and data model are in place. This section's full UI is built in Phase {s.phase}.
            </p>
          </div>
          <ul style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {s.features.map((f) => (
              <li key={f} style={{ display: "flex", gap: 8, fontSize: 13 }}>
                <span style={{ marginTop: 6, width: 6, height: 6, borderRadius: "50%", background: "var(--blue)", flex: "0 0 6px" }} />
                <span style={{ color: "var(--body)" }}>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
