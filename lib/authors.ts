import { createClient } from "@/lib/supabase/server";

/** Names to offer in the editor: team members plus every name used on a post before. */
export async function getAuthorNames(): Promise<string[]> {
  const supabase = await createClient();
  const [profiles, posts] = await Promise.all([
    supabase.from("profiles").select("full_name"),
    supabase.from("posts").select("author_name").not("author_name", "is", null),
  ]);
  const names = [
    ...(profiles.data ?? []).map((p) => p.full_name as string | null),
    ...(posts.data ?? []).map((p) => p.author_name as string | null),
  ];
  return [...new Set(names.map((n) => n?.trim()).filter((n): n is string => !!n))].sort();
}
