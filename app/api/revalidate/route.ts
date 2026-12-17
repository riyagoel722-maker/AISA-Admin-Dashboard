import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

/**
 * Purge the static cache for a path so a freshly-published post appears
 * immediately. Called by the Supabase pg_cron / Edge Function on publish,
 * authenticated with CRON_SECRET. Also usable from the admin after an edit.
 *
 *   POST /api/revalidate
 *   Authorization: Bearer <CRON_SECRET>
 *   { "path": "/blog/my-post" }
 */
export async function POST(req: NextRequest) {
  const auth = req.headers.get("authorization");
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { path } = await req.json().catch(() => ({ path: null }));
  revalidatePath(path || "/blog");
  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");

  return NextResponse.json({ revalidated: true, path: path || "/blog", now: Date.now() });
}
