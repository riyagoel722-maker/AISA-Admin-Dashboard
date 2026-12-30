import { SITE_AUTHOR } from "@/lib/author-profile";

export type UserRole = "administrator" | "editor" | "author" | "contributor";
export type UserStatus = "active" | "invited" | "suspended";
export type ContentStatus =
  | "draft"
  | "published"
  | "scheduled"
  | "pending"
  | "trash";

export interface Profile {
  id: string;
  full_name: string | null;
  email: string | null;
  role: UserRole;
  status: UserStatus;
  avatar_url: string | null;
  created_at: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  parent_id: string | null;
}

export interface Tag {
  id: string;
  slug: string;
  name: string;
  description: string | null;
}

export interface Media {
  id: string;
  storage_path: string;
  alt_text: string | null;
  width: number | null;
  height: number | null;
}

/** Shown when a post has no author name of its own. */
export const DEFAULT_AUTHOR = SITE_AUTHOR.name;

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  body: string | null;
  status: ContentStatus;
  author_id: string | null;
  author_name: string | null;
  featured_image_id: string | null;
  reading_time: number | null;
  published_at: string | null;
  scheduled_at: string | null;
  created_at: string;
  updated_at: string;
  // joined
  featured_image?: Media | null;
  categories?: Category[];
}

export interface SeoMeta {
  seo_title?: string;
  meta_description?: string;
  focus_keyword?: string;
  canonical_url?: string;
  robots_index?: boolean;
  robots_follow?: boolean;
  og_title?: string;
  og_description?: string;
  twitter_title?: string;
  twitter_description?: string;
}

/** Role capability map — the single source of truth for the UI.
 *  The database enforces the same rules via RLS (see 0002_rls.sql). */
export const CAN = {
  managePosts: ["administrator", "editor"] as UserRole[],
  manageOwnPosts: ["administrator", "editor", "author", "contributor"] as UserRole[],
  publish: ["administrator", "editor", "author"] as UserRole[],
  manageSite: ["administrator", "editor"] as UserRole[],
  manageUsers: ["administrator"] as UserRole[],
  manageSettings: ["administrator"] as UserRole[],
};

export function can(role: UserRole | undefined, cap: keyof typeof CAN): boolean {
  return !!role && CAN[cap].includes(role);
}
