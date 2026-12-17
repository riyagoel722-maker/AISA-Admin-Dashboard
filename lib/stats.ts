import { createClient } from "@/lib/supabase/server";

export interface DashboardStats {
  published: number;
  drafts: number;
  scheduled: number;
  pages: number;
  media: number;
  categories: number;
  pendingComments: number;
  connected: boolean;
}

async function count(
  supabase: Awaited<ReturnType<typeof createClient>>,
  table: string,
  filter?: (q: any) => any
): Promise<number> {
  let q = supabase.from(table).select("*", { count: "exact", head: true });
  if (filter) q = filter(q);
  const { count } = await q;
  return count ?? 0;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const empty: DashboardStats = {
    published: 0, drafts: 0, scheduled: 0, pages: 0,
    media: 0, categories: 0, pendingComments: 0, connected: false,
  };
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return empty;

  try {
    const supabase = await createClient();
    const [published, drafts, scheduled, pages, media, categories, pendingComments] =
      await Promise.all([
        count(supabase, "posts", (q) => q.eq("status", "published")),
        count(supabase, "posts", (q) => q.eq("status", "draft")),
        count(supabase, "posts", (q) => q.eq("status", "scheduled")),
        count(supabase, "pages", (q) => q.eq("status", "published")),
        count(supabase, "media"),
        count(supabase, "categories"),
        count(supabase, "comments", (q) => q.eq("status", "pending")),
      ]);
    return { published, drafts, scheduled, pages, media, categories, pendingComments, connected: true };
  } catch {
    return empty;
  }
}
