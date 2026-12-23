import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import PostEditor from "@/components/admin/PostEditor";
import { createPost } from "../actions";
import { getAuthorNames } from "@/lib/authors";
import { createClient } from "@/lib/supabase/server";
import type { Category } from "@/lib/types";

export const metadata = { title: "New post · AISA CMS" };

async function getCategories(): Promise<Category[]> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return [];
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("categories").select("*").order("name");
    return (data as Category[]) ?? [];
  } catch {
    return [];
  }
}

export default async function NewPost() {
  const [categories, authorNames] = await Promise.all([getCategories(), getAuthorNames().catch(() => [])]);
  return (
    <div className="space-y-5">
      <Link href="/admin/posts" className="inline-flex items-center gap-1 text-sm" style={{ color: "var(--color-muted)" }}>
        <ChevronLeft size={15} /> Back to posts
      </Link>
      <PostEditor action={createPost} categories={categories} authorNames={authorNames} />
    </div>
  );
}
