"use client";

import { useRef, useState } from "react";
import {
  Bold, Italic, Heading2, Heading3, List, ListOrdered,
  Quote, Link2, Code, Save, Send, CalendarClock,
} from "lucide-react";
import { slugify } from "@/lib/slug";
import type { Category, Post, SeoMeta } from "@/lib/types";

interface Props {
  action: (formData: FormData) => void;
  categories: Category[];
  post?: Partial<Post>;
  seo?: SeoMeta;
  categoryId?: string;
}

const TOOLS = [
  { cmd: "bold", icon: Bold, label: "Bold" },
  { cmd: "italic", icon: Italic, label: "Italic" },
  { cmd: "formatBlock:h2", icon: Heading2, label: "Heading 2" },
  { cmd: "formatBlock:h3", icon: Heading3, label: "Heading 3" },
  { cmd: "insertUnorderedList", icon: List, label: "Bullet list" },
  { cmd: "insertOrderedList", icon: ListOrdered, label: "Numbered list" },
  { cmd: "formatBlock:blockquote", icon: Quote, label: "Quote" },
  { cmd: "formatBlock:pre", icon: Code, label: "Code block" },
  { cmd: "createLink", icon: Link2, label: "Link" },
];

export default function PostEditor({ action, categories, post, seo, categoryId }: Props) {
  const editorRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLInputElement>(null);
  const intentRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(!!post?.slug);
  const [seoTitle, setSeoTitle] = useState(seo?.seo_title ?? "");
  const [metaDesc, setMetaDesc] = useState(seo?.meta_description ?? "");
  const [showSchedule, setShowSchedule] = useState(false);

  function exec(cmd: string) {
    if (cmd === "createLink") {
      const url = prompt("Link URL");
      if (url) document.execCommand("createLink", false, url);
      return;
    }
    if (cmd.startsWith("formatBlock:")) {
      document.execCommand("formatBlock", false, cmd.split(":")[1]);
      return;
    }
    document.execCommand(cmd);
    editorRef.current?.focus();
  }

  function submit(intent: string) {
    if (bodyRef.current && editorRef.current) bodyRef.current.value = editorRef.current.innerHTML;
    if (intentRef.current) intentRef.current.value = intent;
  }

  const counter = (v: string, min: number, max: number) => {
    const ok = v.length >= min && v.length <= max;
    return <span style={{ color: ok ? "var(--color-good)" : "var(--color-muted)" }}>{v.length}/{max}</span>;
  };

  return (
    <form action={action} className="grid lg:grid-cols-[1fr_320px] gap-6 items-start">
      {post?.id && <input type="hidden" name="id" value={post.id} />}
      <input type="hidden" name="body" ref={bodyRef} />
      <input type="hidden" name="intent" ref={intentRef} defaultValue="draft" />

      {/* Main column ------------------------------------------------------ */}
      <div className="space-y-4 min-w-0">
        <input
          name="title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (!slugEdited) setSlug(slugify(e.target.value));
          }}
          placeholder="Post title"
          className="w-full text-2xl font-bold bg-transparent outline-none"
          style={{ fontFamily: "var(--font-display)" }}
        />

        <div className="flex items-center gap-1.5 text-sm" style={{ color: "var(--color-muted)" }}>
          <span>/blog/</span>
          <input
            name="slug"
            value={slug}
            onChange={(e) => { setSlug(e.target.value); setSlugEdited(true); }}
            className="bg-transparent outline-none border-b border-dashed"
            style={{ color: "var(--color-royal)", minWidth: "8rem" }}
          />
        </div>

        <div className="card overflow-hidden">
          <div className="flex items-center gap-0.5 p-2 border-b flex-wrap" style={{ background: "var(--color-canvas)" }}>
            {TOOLS.map((t) => {
              const Icon = t.icon;
              return (
                <button key={t.cmd} type="button" onClick={() => exec(t.cmd)} title={t.label}
                  className="w-8 h-8 grid place-items-center rounded-md hover:bg-[var(--color-canvas-2)]">
                  <Icon size={16} />
                </button>
              );
            })}
          </div>
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            className="prose-editor p-5 min-h-[360px] outline-none text-[0.95rem] leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post?.body ?? "<p></p>" }}
          />
        </div>

        <div>
          <label className="label">Excerpt</label>
          <textarea name="excerpt" defaultValue={post?.excerpt ?? ""} rows={2}
            className="field" placeholder="1–2 sentences shown on cards and in search results." />
        </div>
      </div>

      {/* Sidebar ---------------------------------------------------------- */}
      <div className="space-y-4">
        <div className="card p-4 space-y-3">
          <h3 className="text-sm font-semibold">Publish</h3>
          <div className="flex flex-col gap-2">
            <button type="submit" onClick={() => submit("draft")} className="btn btn-ghost justify-center">
              <Save size={15} /> Save draft
            </button>
            <button type="submit" onClick={() => submit("published")} className="btn btn-primary justify-center">
              <Send size={15} /> Publish
            </button>
            <button type="button" onClick={() => setShowSchedule((v) => !v)}
              className="btn btn-ghost justify-center">
              <CalendarClock size={15} /> Schedule
            </button>
            {showSchedule && (
              <div className="space-y-2 pt-1">
                <input type="datetime-local" name="scheduled_at" className="field" />
                <button type="submit" onClick={() => submit("scheduled")}
                  className="btn btn-primary w-full justify-center">
                  Schedule publication
                </button>
                <p className="text-xs" style={{ color: "var(--color-muted)" }}>
                  Published automatically at the set time by the server (pg_cron), not a browser timer.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="card p-4 space-y-3">
          <h3 className="text-sm font-semibold">Category</h3>
          <select name="category_id" defaultValue={categoryId ?? ""} className="field">
            <option value="">Uncategorized</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div className="card p-4 space-y-3">
          <h3 className="text-sm font-semibold">SEO</h3>
          <div>
            <div className="flex justify-between">
              <label className="label">SEO title</label>
              <span className="text-xs">{counter(seoTitle, 30, 60)}</span>
            </div>
            <input name="seo_title" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)}
              className="field" placeholder={title || "Post title"} />
          </div>
          <div>
            <div className="flex justify-between">
              <label className="label">Meta description</label>
              <span className="text-xs">{counter(metaDesc, 120, 160)}</span>
            </div>
            <textarea name="meta_description" value={metaDesc} onChange={(e) => setMetaDesc(e.target.value)}
              rows={3} className="field" placeholder="1–2 sentences for search results." />
          </div>
          <div>
            <label className="label">Focus keyword</label>
            <input name="focus_keyword" defaultValue={seo?.focus_keyword ?? ""} className="field" />
          </div>
          <div className="rounded-lg p-3" style={{ background: "var(--color-canvas)" }}>
            <p className="text-xs font-medium mb-0.5" style={{ color: "var(--color-ocean)" }}>
              {process.env.NEXT_PUBLIC_SITE_URL || "aisolutionsandautomation.com"}/blog/{slug || "…"}
            </p>
            <p className="text-sm font-medium" style={{ color: "#1a0dab" }}>{seoTitle || title || "Post title"}</p>
            <p className="text-xs" style={{ color: "var(--color-ink-soft)" }}>
              {metaDesc || "Your meta description preview appears here."}
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}
