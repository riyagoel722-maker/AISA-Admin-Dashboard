"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCurrentProfile } from "@/lib/auth/session";
import { slugify, readingTime } from "@/lib/slug";
import type { ContentStatus } from "@/lib/types";

async function logActivity(action: string, targetId: string) {
  try {
    const supabase = await createClient();
    const profile = await getCurrentProfile();
    await supabase.from("activity_logs").insert({
      actor_id: profile?.id ?? null,
      action,
      target_type: "post",
      target_id: targetId,
    });
  } catch {
    /* non-fatal */
  }
}

function buildPayload(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const body = String(formData.get("body") || "");
  const slug = slugify(String(formData.get("slug") || "") || title);
  const intent = String(formData.get("intent") || "draft") as ContentStatus;
  const scheduledRaw = String(formData.get("scheduled_at") || "");

  const status: ContentStatus =
    intent === "scheduled" && scheduledRaw ? "scheduled" : intent;

  return {
    title,
    slug,
    excerpt: String(formData.get("excerpt") || "") || null,
    body,
    status,
    reading_time: readingTime(body),
    scheduled_at: status === "scheduled" ? new Date(scheduledRaw).toISOString() : null,
    published_at: status === "published" ? new Date().toISOString() : null,
  };
}

async function saveSeoAndTaxonomy(postId: string, formData: FormData) {
  const supabase = await createClient();

  // SEO
  await supabase.from("seo_meta").upsert(
    {
      target_type: "post",
      target_id: postId,
      seo_title: String(formData.get("seo_title") || "") || null,
      meta_description: String(formData.get("meta_description") || "") || null,
      focus_keyword: String(formData.get("focus_keyword") || "") || null,
    },
    { onConflict: "target_type,target_id" }
  );

  // Category (single select for this phase)
  const categoryId = String(formData.get("category_id") || "");
  await supabase.from("post_categories").delete().eq("post_id", postId);
  if (categoryId) {
    await supabase.from("post_categories").insert({ post_id: postId, category_id: categoryId });
  }
}

export async function createPost(formData: FormData) {
  const supabase = await createClient();
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login");

  const payload = buildPayload(formData);
  const { data, error } = await supabase
    .from("posts")
    .insert({ ...payload, author_id: profile.id })
    .select("id")
    .single();

  if (error) redirect(`/admin/posts/new?error=${encodeURIComponent(error.message)}`);

  await saveSeoAndTaxonomy(data.id, formData);
  await logActivity(`created post (${payload.status})`, data.id);
  revalidatePath("/admin/posts");
  redirect(`/admin/posts/${data.id}/edit?saved=1`);
}

export async function updatePost(formData: FormData) {
  const supabase = await createClient();
  const id = String(formData.get("id"));
  const payload = buildPayload(formData);

  const { error } = await supabase.from("posts").update(payload).eq("id", id);
  if (error) redirect(`/admin/posts/${id}/edit?error=${encodeURIComponent(error.message)}`);

  await saveSeoAndTaxonomy(id, formData);
  await logActivity(`updated post (${payload.status})`, id);
  revalidatePath("/admin/posts");
  revalidatePath(`/blog/${payload.slug}`);
  redirect(`/admin/posts/${id}/edit?saved=1`);
}

export async function setStatus(id: string, status: ContentStatus) {
  const supabase = await createClient();
  const patch: Record<string, unknown> = { status };
  if (status === "published") patch.published_at = new Date().toISOString();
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
