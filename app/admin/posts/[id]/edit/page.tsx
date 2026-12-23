import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import PostEditor from "@/components/admin/PostEditor";
import { updatePost } from "../../actions";
import { getAuthorNames } from "@/lib/authors";
import { createClient } from "@/lib/supabase/server";
import type { Category, Post, SeoMeta } from "@/lib/types";

export const metadata = { title: "Edit post · AISA CMS" };

export default async function EditPost({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { id } = await params;
  const { saved, error } = await searchParams;

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) notFound();
  const supabase = await createClient();

  const [{ data: post }, { data: seo }, { data: cats }, { data: pc }, authorNames] = await Promise.all([
    supabase.from("posts").select("*, featured_image:media(id, storage_path, alt_text, width, height)").eq("id", id).single(),
    supabase.from("seo_meta").select("*").eq("target_type", "post").eq("target_id", id).maybeSingle(),
    supabase.from("categories").select("*").order("name"),
    supabase.from("post_categories").select("category_id").eq("post_id", id).limit(1).maybeSingle(),
    getAuthorNames(),
  ]);

  if (!post) notFound();

  return (
    <div className="space-y-5">
      <Link href="/admin/posts" className="inline-flex items-center gap-1 text-sm" style={{ color: "var(--color-muted)" }}>
        <ChevronLeft size={15} /> Back to posts
      </Link>
      <PostEditor
        key={id}
        action={updatePost}
        categories={(cats as Category[]) ?? []}
        authorNames={authorNames}
        post={post as Post}
        seo={(seo as SeoMeta) ?? undefined}
        categoryId={(pc as { category_id?: string } | null)?.category_id}
        initialNotice={error ? { error } : saved ? { status: (post as Post).status } : undefined}
      />
    </div>
  );
}
