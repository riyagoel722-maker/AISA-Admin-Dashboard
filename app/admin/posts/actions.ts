"use server";

import { revalidatePath } from "next/cache";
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

export interface SaveResult {
  id?: string;
  slug?: string;
  status?: ContentStatus;
  error?: string;
}

const INTENTS: ContentStatus[] = ["draft", "published", "scheduled"];

/** Reads the editor form, or says in plain words what is wrong with it. */
function readForm(formData: FormData) {
  const text = (name: string) => String(formData.get(name) || "").trim();
  const title = text("title");
  const body = String(formData.get("body") || "");
  const slug = slugify(text("slug") || title);
  const status = text("intent") as ContentStatus;
  const bannerId = text("featured_image_id");
  // The browser sends an absolute time: only it knows the writer's time zone
  const scheduledAt = new Date(text("scheduled_at"));
  const chosenDate = text("published_at") ? new Date(text("published_at")) : null;

  if (!INTENTS.includes(status)) return { error: "Unknown action. Reload the page and try again." };
  if (!title) return { error: "Add a title first." };
  if (!slug) return { error: "Add a web address after /blog/, using English letters or numbers." };
  if (status === "scheduled") {
    if (isNaN(scheduledAt.getTime())) return { error: "Choose the date and time to publish." };
    if (scheduledAt.getTime() <= Date.now()) {
      return { error: "That time has already passed. Choose a later time, or publish now." };
    }
  }
  if (chosenDate && isNaN(chosenDate.getTime())) return { error: "The published date is not valid." };
  if (status === "published" && chosenDate && chosenDate.getTime() > Date.now() + 60_000) {
    return { error: "The published date is in the future. Use Schedule to publish later." };
  }
  if (status !== "draft" && bannerId && !text("featured_image_alt")) {
    return { error: "Add alt text for the banner first." };
  }

  return {
    payload: {
      title,
      slug,
      excerpt: text("excerpt") || null,
      body,
      status,
      author_name: text("author_name") || null,
      featured_image_id: bannerId || null,
      reading_time: readingTime(body),
      scheduled_at: status === "scheduled" ? scheduledAt.toISOString() : null,
      // The writer's chosen date wins; otherwise "now" (updatePost keeps an existing date)
      published_at: status === "published" ? (chosenDate ?? new Date()).toISOString() : chosenDate?.toISOString() ?? null,
      chosen_date: !!chosenDate,
    },
  };
}

function explain(error: { code?: string; message: string }): string {
  if (error.code === "23505") return "Another post already uses this web address. Change the part after /blog/ and save again.";
  if (error.code === "PGRST204") return "The database is missing an update. Run supabase/migrations/0004_banner_author_scheduling.sql in Supabase.";
  return error.message;
}

/** Everything kept outside the posts table. Returns a message if any of it failed. */
async function saveDetails(postId: string, formData: FormData): Promise<string | undefined> {
  const supabase = await createClient();
  const failures: { message: string }[] = [];
  const check = ({ error }: { error: { message: string } | null }) => { if (error) failures.push(error); };

  // SEO
  check(await supabase.from("seo_meta").upsert(
    {
      target_type: "post",
      target_id: postId,
      seo_title: String(formData.get("seo_title") || "") || null,
      meta_description: String(formData.get("meta_description") || "") || null,
      focus_keyword: String(formData.get("focus_keyword") || "") || null,
    },
    { onConflict: "target_type,target_id" }
  ));

  // Category (single select for this phase)
  const categoryId = String(formData.get("category_id") || "");
  check(await supabase.from("post_categories").delete().eq("post_id", postId));
  if (categoryId) {
    check(await supabase.from("post_categories").insert({ post_id: postId, category_id: categoryId }));
  }

  // Banner alt text
  const bannerId = String(formData.get("featured_image_id") || "");
  if (bannerId) {
    const alt = String(formData.get("featured_image_alt") || "").trim();
    check(await supabase.from("media").update({ alt_text: alt || null }).eq("id", bannerId));
  }

  if (failures.length) return `The post was saved, but some details were not: ${failures[0].message}`;
}

/*
 * Both save actions return their outcome instead of redirecting, so that a failed
 * save leaves the writer on the same page with everything they typed.
 */
export async function createPost(formData: FormData): Promise<SaveResult> {
  const profile = await getCurrentProfile();
  if (!profile) return { error: "You have been signed out. Sign in again in another tab, then save here." };

  const { payload, error: invalid } = readForm(formData);
  if (!payload) return { error: invalid };
  const { chosen_date: _c, ...row } = payload;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .insert({ ...row, author_id: profile.id })
    .select("id")
    .single();
  if (error) return { error: explain(error) };

  const detailsError = await saveDetails(data.id, formData);
  await logActivity(`created post (${payload.status})`, data.id);
  revalidatePath("/admin/posts");
  return { id: data.id, slug: payload.slug, status: payload.status, error: detailsError };
}

export async function updatePost(formData: FormData): Promise<SaveResult> {
  const profile = await getCurrentProfile();
  if (!profile) return { error: "You have been signed out. Sign in again in another tab, then save here." };

  const { payload, error: invalid } = readForm(formData);
  if (!payload) return { error: invalid };

  const supabase = await createClient();
  const id = String(formData.get("id"));

  // Editing a live article must not move its publication date
  const { data: before } = await supabase.from("posts").select("status, published_at").eq("id", id).maybeSingle();
  const { chosen_date, ...row } = payload;
  if (row.status === "published" && !chosen_date && before?.published_at) {
    row.published_at = before.published_at;
  }

  // Row Level Security skips a row it won't allow without raising an error, so ask for it back
  const { data, error } = await supabase.from("posts").update(row).eq("id", id).select("id").maybeSingle();
  if (error) return { error: explain(error) };
  if (!data) return { error: "Not saved: this account is not allowed to edit this post." };

  const detailsError = await saveDetails(id, formData);
  await logActivity(`updated post (${payload.status})`, id);
  revalidatePath("/admin/posts");
  revalidatePath(`/blog/${payload.slug}`);
  return { id, slug: payload.slug, status: payload.status, error: detailsError };
}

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
