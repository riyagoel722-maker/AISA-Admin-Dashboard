"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { logActivity } from "@/lib/posts/save";
import type { ContentStatus } from "@/lib/types";

export async function setStatus(id: string, status: ContentStatus) {
  const supabase = await createClient();
  const patch: Record<string, unknown> = { status };
  if (status === "published") {
    // Keep the original date when a post is published again
    const { data: before } = await supabase.from("posts").select("published_at").eq("id", id).maybeSingle();
    if (!before?.published_at) patch.published_at = new Date().toISOString();
  }
  await supabase.from("posts").update(patch).eq("id", id);
  await logActivity(`set status: ${status}`, id);
  revalidatePath("/admin/posts");
}

export async function trashPost(formData: FormData) {
  await setStatus(String(formData.get("id")), "trash");
}
export async function restorePost(formData: FormData) {
  await setStatus(String(formData.get("id")), "draft");
}
