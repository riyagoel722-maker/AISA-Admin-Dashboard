import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { trashPost, restorePost } from "./actions";
import { SITE_URL } from "@/lib/site";
import LocalTime from "@/components/admin/LocalTime";
import { DEFAULT_AUTHOR, type Post, type ContentStatus } from "@/lib/types";

export const metadata = { title: "Posts · AISA CMS" };

const TABS: Array<{ key: string; label: string; status?: ContentStatus }> = [
  { key: "all", label: "All" },
  { key: "published", label: "Published", status: "published" },
  { key: "draft", label: "Drafts", status: "draft" },
  { key: "scheduled", label: "Scheduled", status: "scheduled" },
  { key: "pending", label: "Pending", status: "pending" },
  { key: "trash", label: "Trash", status: "trash" },
];

function badgeClass(status: ContentStatus) {
  return ({ published: "badge-published", draft: "badge-draft", scheduled: "badge-scheduled",
    pending: "badge-pending", trash: "badge-trash" }[status] || "badge-draft");
}

async function fetchPosts(filter: string, q: string): Promise<Post[] | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return [];
  try {
    const supabase = await createClient();
    let query = supabase
      .from("posts")
      .select("id, slug, title, status, published_at, scheduled_at, updated_at, author_name")
      .order("published_at", { ascending: false, nullsFirst: true })
      .order("updated_at", { ascending: false });
    const tab = TABS.find((t) => t.key === filter);
    if (tab?.status) query = query.eq("status", tab.status);
    else query = query.neq("status", "trash");
    if (q) query = query.ilike("title", `%${q}%`);
    const { data, error } = await query;
    if (error) throw error;
    return (data as unknown as Post[]) ?? [];
  } catch {
    return null;
  }
}

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string; q?: string }>;
}) {
  const { filter = "all", q = "" } = await searchParams;
  const posts = await fetchPosts(filter, q);

  return (
    <>
      <h1 className="page-title" style={{ display: "inline-block", marginRight: 10 }}>Posts</h1>
      <Link href="/admin/posts/new" className="btn btn-secondary" style={{ verticalAlign: "4px" }}>Add New</Link>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", margin: "14px 0 10px" }}>
        <nav className="filter-links">
          {TABS.map((t, i) => (
            <span key={t.key}>
              {i > 0 && <span className="count"> | </span>}
              <Link href={`/admin/posts?filter=${t.key}`} className={filter === t.key ? "cur" : ""}>{t.label}</Link>
            </span>
          ))}
        </nav>
        <form style={{ width: 260 }}>
          <input type="hidden" name="filter" value={filter} />
          <input name="q" defaultValue={q} className="field" placeholder="Search posts…" />
        </form>
      </div>

      {posts === null ? (
        <Empty text="Couldn't load the posts from the database. Reload the page, and check Supabase if it keeps happening." />
      ) : posts.length === 0 ? (
        <Empty text="No posts found." />
      ) : (
        <table className="wp-table">
          <thead>
            <tr>
              <th>Title</th>
              <th style={{ width: 160 }}>Author</th>
              <th style={{ width: 120 }}>Status</th>
              <th style={{ width: 180 }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.id}>
                <td>
                  <Link href={`/admin/posts/${p.id}/edit`} style={{ fontWeight: 600, fontSize: 14 }}>
                    {p.title || "(no title)"}
                  </Link>
                  <div className="row-actions">
                    <Link href={`/admin/posts/${p.id}/edit`}>Edit</Link>
                    <span> | </span>
                    {p.status === "trash" ? (
                      <RestoreLink id={p.id} />
                    ) : (
                      <TrashLink id={p.id} />
                    )}
                    {/* Only a published post has a page to open */}
                    {p.status === "published" && (
                      <>
                        <span> | </span>
                        <a href={`${SITE_URL}/blog/${p.slug}`} target="_blank" rel="noreferrer">View</a>
                      </>
                    )}
                  </div>
                </td>
                <td style={{ color: "var(--body)" }}>{p.author_name || DEFAULT_AUTHOR}</td>
                <td><span className={`badge ${badgeClass(p.status)}`} style={{ textTransform: "capitalize" }}>{p.status}</span></td>
                <td style={{ color: "var(--muted)" }}>
                  {p.status === "published" && p.published_at ? (
                    <>Published<br /><LocalTime wp iso={p.published_at} /></>
                  ) : p.status === "scheduled" && p.scheduled_at ? (
                    <>Scheduled<br /><LocalTime wp iso={p.scheduled_at} /></>
                  ) : (
                    <>Last Modified<br /><LocalTime wp iso={p.updated_at} /></>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}

function TrashLink({ id }: { id: string }) {
  return (
    <form action={trashPost} style={{ display: "inline" }}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" style={{ background: "none", border: "none", color: "#b32d2e", cursor: "pointer", padding: 0, fontSize: 12 }}>Trash</button>
    </form>
  );
}
function RestoreLink({ id }: { id: string }) {
  return (
    <form action={restorePost} style={{ display: "inline" }}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" style={{ background: "none", border: "none", color: "var(--blue)", cursor: "pointer", padding: 0, fontSize: 12 }}>Restore</button>
    </form>
  );
}

function Empty({ text }: { text: string }) {
  return <div className="card" style={{ padding: 40, textAlign: "center", color: "var(--muted)" }}>{text}</div>;
}
