import { NextResponse, type NextRequest } from "next/server";
import { createPost, updatePost } from "@/lib/posts/save";

/**
 * Saves a post from the editor.
 *
 * A route rather than a server action: an action's address changes with each release,
 * so an editor left open across one could no longer save, and actions refuse articles
 * over 1 MB. Always answers with a SaveResult, including when signed out.
 */
export async function POST(request: NextRequest) {
  // Server actions check this by themselves; a route has to
  const origin = request.headers.get("origin");
  if (!origin || new URL(origin).host !== request.headers.get("host")) {
    return NextResponse.json({ error: "Not saved: the request came from another website." }, { status: 403 });
  }

  const formData = await request.formData();
  return NextResponse.json(await (formData.get("id") ? updatePost(formData) : createPost(formData)));
}
