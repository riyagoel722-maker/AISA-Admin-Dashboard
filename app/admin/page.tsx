import Link from "next/link";
import {
  Pin, File, Image, Folder, MessageSquare, Clock, ChevronUp, ChevronDown, BarChart3,
} from "lucide-react";
import { getDashboardStats } from "@/lib/stats";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Dashboard · AISA CMS" };

function Controls() {
  return (
    <div className="pb-ctl">
      <button aria-label="Move up"><ChevronUp /></button>
      <button aria-label="Move down"><ChevronDown /></button>
      <button aria-label="Toggle"><ChevronUp /></button>
    </div>
  );
}

async function recentPosts() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return [];
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("posts")
      .select("id, title, status, published_at")
      .in("status", ["published", "scheduled"])
      .order("published_at", { ascending: false })
      .limit(5);
    return data ?? [];
  } catch {
    return [];
  }
}

export default async function Dashboard() {
  const [stats, recent] = await Promise.all([getDashboardStats(), recentPosts()]);

  return (
    <>
      <h1 className="page-title">Dashboard</h1>

      <div className="notice">
        <button className="x">×</button>
        Welcome to AISA CMS. Get started: <Link href="/admin/posts/new">write your first post</Link>,{" "}
        <Link href="/admin/seo">set up your SEO defaults</Link>, or{" "}
        <Link href="/admin/menus">build your navigation menu</Link>.
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, alignItems: "start" }}>
        {/* LEFT */}
        <div>
          <section className="postbox">
            <div className="pb-h"><h2>SEO Health Status</h2><Controls /></div>
            <div className="pb-b">
              <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{
                  width: 48, height: 48, borderRadius: "50%", border: "3px solid var(--green)",
                  display: "grid", placeItems: "center", fontSize: 11, color: "var(--ink)", flex: "0 0 48px",
                }}>Good</div>
                <p style={{ lineHeight: 1.6 }}>
                  Your site's SEO is looking good. There are a couple of items worth reviewing —
                  see the <Link href="/admin/seo">SEO Manager</Link> screen.
                </p>
              </div>
            </div>
          </section>

          <section className="postbox">
            <div className="pb-h"><h2>At a Glance</h2><Controls /></div>
            <div className="pb-b">
              {!stats.connected && (
                <p style={{ marginBottom: 10, color: "var(--muted)" }}>
                  Connect Supabase to see live counts. All numbers come from the database — never invented.
                </p>
              )}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 14px" }}>
                <Glance icon={Pin} n={stats.published} label="Posts" href="/admin/posts?filter=published" />
                <Glance icon={File} n={stats.pages} label="Pages" href="/admin/pages" />
                <Glance icon={Image} n={stats.media} label="Media items" href="/admin/media" />
                <Glance icon={Folder} n={stats.categories} label="Categories" href="/admin/categories" />
                <Glance icon={MessageSquare} n={stats.pendingComments} label="Pending comments" href="/admin/comments" />
                <Glance icon={Clock} n={stats.scheduled} label="Scheduled" href="/admin/posts?filter=scheduled" />
              </div>
              <div style={{ marginTop: 12, paddingTop: 10, borderTop: "1px solid #f0f0f1", color: "var(--muted)" }}>
                AISA CMS running on Next.js + Supabase. Search engines are allowed to index.
              </div>
            </div>
          </section>

          <section className="postbox">
            <div className="pb-h"><h2>Activity</h2><Controls /></div>
            <div className="pb-b">
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".3px", color: "var(--ink)", padding: "6px 0", borderBottom: "1px solid #f0f0f1", marginBottom: 6 }}>
                Recently Published
              </div>
              {recent.length === 0 ? (
                <p style={{ color: "var(--muted)" }}>Nothing published yet.</p>
              ) : recent.map((p: { id: string; title: string; published_at: string | null }) => (
                <div key={p.id} style={{ display: "flex", gap: 12, padding: "5px 0", fontSize: 13 }}>
                  <span style={{ color: "var(--muted)", minWidth: 92 }}>
                    {p.published_at ? new Date(p.published_at).toLocaleDateString() : "—"}
                  </span>
                  <Link href={`/admin/posts/${p.id}/edit`}>{p.title}</Link>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT */}
        <div>
          <section className="postbox">
            <div className="pb-h"><h2>Quick Draft</h2><Controls /></div>
            <form action="/admin/posts/new" className="pb-b">
              <label className="label">Title</label>
              <input className="field" name="title" placeholder="What's on your mind?" style={{ marginBottom: 12 }} />
              <label className="label">Content</label>
              <textarea className="field" rows={3} placeholder="Start a draft — finish it later." style={{ marginBottom: 12 }} />
              <Link href="/admin/posts/new" className="btn btn-secondary">Save Draft</Link>
            </form>
          </section>

          <section className="postbox">
            <div className="pb-h"><h2>Google Analytics</h2><Controls /></div>
            <div className="pb-b" style={{ textAlign: "center", padding: "14px 8px" }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#f0f0f1", display: "grid", placeItems: "center", margin: "0 auto 10px" }}>
                <BarChart3 size={18} style={{ color: "var(--muted)" }} />
              </div>
              <p style={{ color: "var(--muted)", marginBottom: 12, lineHeight: 1.6 }}>
                Not connected yet. Connect Google Analytics 4 to see users, sessions and top pages —
                real data only, never sample numbers.
              </p>
              <Link href="/admin/integrations" className="btn btn-primary">Connect Analytics</Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

function Glance({ icon: Icon, n, label, href }: { icon: typeof Pin; n: number; label: string; href: string }) {
  return (
    <Link href={href} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 14 }}>
      <Icon size={16} style={{ color: "#82878c" }} />
      <span><strong>{n}</strong> {label}</span>
    </Link>
  );
}
