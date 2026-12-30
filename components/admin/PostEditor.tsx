"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Bold, Italic, Heading2, Heading3, List, ListOrdered,
  Quote, Link2, Code, Save, Send, CalendarClock,
} from "lucide-react";
import { slugify } from "@/lib/slug";
import { mediaUrl } from "@/lib/media";
import { IMAGE_TYPES, uploadImage } from "@/lib/upload-image";
import type { SaveResult } from "@/lib/posts/save";
import type { Category, ContentStatus, Post, SeoMeta } from "@/lib/types";
import AuthorField from "./AuthorField";
import BannerField from "./BannerField";
import LinkPanel, { findLinkTarget, type LinkTarget } from "./LinkPanel";

interface Props {
  categories: Category[];
  authorNames: string[];
  post?: Partial<Post>;
  seo?: SeoMeta;
  categoryId?: string;
  initialNotice?: Notice;
}

type Notice = Pick<SaveResult, "status" | "error">;

const SAVED: Partial<Record<ContentStatus, string>> = {
  draft: "Draft saved.",
  published: "Saved. The article is live.",
  scheduled: "Scheduled. It will go live by itself at the time below.",
};

/** The value a datetime-local field expects, in the browser's own time zone. */
function toLocalInput(iso: string): string {
  const d = new Date(iso);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
}

/**
 * Pasted pictures arrive written out in full inside the text, which makes an article
 * several megabytes long. Move each to the media library and leave a link in its place.
 */
async function storePastedImages(editor: HTMLElement) {
  for (const img of editor.querySelectorAll<HTMLImageElement>('img[src^="data:image/"]')) {
    const blob = await (await fetch(img.src)).blob();
    if (!IMAGE_TYPES.includes(blob.type)) continue;
    const { storage_path } = await uploadImage(blob, "articles", img.alt || "Pasted picture");
    img.src = mediaUrl(storage_path);
    img.removeAttribute("srcset");
  }
}

/** Sends the form and says in plain words what happened, whatever goes wrong. */
async function send(formData: FormData): Promise<SaveResult> {
  const kept = "Your text is still here";
  let response: Response;
  try {
    response = await fetch("/api/posts", { method: "POST", body: formData });
  } catch {
    return { error: `Not saved: no connection to the server. ${kept}. Check your internet and try again.` };
  }
  if (response.status === 413) {
    return { error: `Not saved: the article is too large. ${kept}. Remove large pasted pictures or split it in two.` };
  }
  try {
    return await response.json();
  } catch {
    return { error: `Not saved: the server had a problem (code ${response.status}). ${kept}, so try again in a minute.` };
  }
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

export default function PostEditor({ categories, authorNames, post, seo, categoryId, initialNotice }: Props) {
  const editorRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState<Notice | undefined>(initialNotice);
  const saving = useRef(false);
  const unsaved = useRef(false);

  // One object for the life of the editor. React rewrites the element whenever it is
  // given a new one, which erased the article each time any other field changed.
  const [initialBody] = useState({ __html: post?.body || "<p></p>" });

  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(!!post?.slug);
  const [seoTitle, setSeoTitle] = useState(seo?.seo_title ?? "");
  const [metaDesc, setMetaDesc] = useState(seo?.meta_description ?? "");
  const [showSchedule, setShowSchedule] = useState(post?.status === "scheduled");
  const [scheduleAt, setScheduleAt] = useState("");
  const [publishedAt, setPublishedAt] = useState("");
  const [timeZone, setTimeZone] = useState("");

  // Only the browser knows the writer's time zone, so this can't be rendered on the server
  useEffect(() => {
    setTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    if (post?.scheduled_at) setScheduleAt(toLocalInput(post.scheduled_at));
    if (post?.published_at) setPublishedAt(toLocalInput(post.published_at));
  }, [post?.scheduled_at, post?.published_at]);

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => { if (unsaved.current) e.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);

  const [linkTarget, setLinkTarget] = useState<LinkTarget | null>(null);

  const markUnsaved = () => { unsaved.current = true; };

  function exec(cmd: string) {
    if (cmd === "createLink") {
      setLinkTarget(linkTarget || !editorRef.current ? null : findLinkTarget(editorRef.current));
      return;
    }
    if (cmd.startsWith("formatBlock:")) {
      document.execCommand("formatBlock", false, cmd.split(":")[1]);
      return;
    }
    document.execCommand(cmd);
    editorRef.current?.focus();
  }

  function save(e: React.FormEvent<HTMLFormElement>) {
    // Handled here rather than by <form action>, which clears fields after every save
    e.preventDefault();
    if (saving.current) return;
    const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const formData = new FormData(e.currentTarget);
    formData.set("intent", button?.value || "draft");
    formData.set("scheduled_at", scheduleAt ? new Date(scheduleAt).toISOString() : "");
    formData.set("published_at", publishedAt ? new Date(publishedAt).toISOString() : "");

    saving.current = true;
    unsaved.current = false;
    setNotice(undefined);
    startTransition(async () => {
      let result: SaveResult;
      try {
        if (editorRef.current) await storePastedImages(editorRef.current);
        formData.set("body", editorRef.current?.innerHTML ?? "");
        result = await send(formData);
      } catch (error) {
        result = { error: `Not saved: a pasted picture could not be uploaded (${(error as Error).message}). Your text is still here. Remove the picture or try again.` };
      }

      if (result.id && !post?.id) {
        // First save: carry on editing this same post. "replace" keeps Back from
        // returning to an empty form, and saving stays locked so no copy is made.
        const outcome = result.error ? `error=${encodeURIComponent(result.error)}` : "saved=1";
        startTransition(() => router.replace(`/admin/posts/${result.id}/edit?${outcome}`));
        return;
      }

      saving.current = false;
      if (result.error) unsaved.current = true;
      startTransition(() => {
        setNotice(result);
        if (result.slug) setSlug(result.slug);
        if (result.id) router.refresh();
      });
    });
  }

  const status = post?.status ?? "draft";
  const locked = pending || uploading;

  const counter = (v: string, min: number, max: number) => {
    const ok = v.length >= min && v.length <= max;
    return <span style={{ color: ok ? "var(--color-good)" : "var(--color-muted)" }}>{v.length}/{max}</span>;
  };

  return (
    <form onSubmit={save} onInput={markUnsaved} className="grid lg:grid-cols-[1fr_320px] gap-6 items-start">
      {post?.id && <input type="hidden" name="id" value={post.id} />}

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
                  onMouseDown={(e) => e.preventDefault() /* keep the text selected */}
                  className="w-8 h-8 grid place-items-center rounded-md hover:bg-[var(--color-canvas-2)]">
                  <Icon size={16} />
                </button>
              );
            })}
          </div>
          {linkTarget && editorRef.current && (
            <LinkPanel editor={editorRef.current} target={linkTarget}
              onClose={() => setLinkTarget(null)} onChange={markUnsaved} />
          )}
          <div
            ref={editorRef}
            onMouseDown={() => setLinkTarget(null)}
            contentEditable={!(pending && !post?.id)}
            suppressContentEditableWarning
            className="prose-editor p-5 min-h-[360px] outline-none text-[0.95rem] leading-relaxed"
            dangerouslySetInnerHTML={initialBody}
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
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">Publish</h3>
            {post?.id && <span className={`badge badge-${status}`} style={{ textTransform: "capitalize" }}>{status}</span>}
          </div>
          {notice?.error && (
            <p role="alert" className="rounded p-2 text-sm" style={{ background: "var(--color-danger-soft)", color: "var(--color-danger)" }}>
              {notice.error}
            </p>
          )}
          {notice?.status && !notice.error && (
            <p role="status" className="rounded p-2 text-sm" style={{ background: "var(--color-good-soft)", color: "#0a7227" }}>
              {SAVED[notice.status]}
            </p>
          )}
          <label className="block space-y-1">
            <span className="text-xs font-medium" style={{ color: "var(--color-muted)" }}>Published on</span>
            <input type="datetime-local" className="field" value={publishedAt}
              max={toLocalInput(new Date().toISOString())}
              onChange={(e) => { setPublishedAt(e.target.value); markUnsaved(); }} />
            <span className="block text-xs" style={{ color: "var(--color-muted)" }}>
              {publishedAt ? "Shown on the article. Editing the post keeps this date." : "Leave empty to use the moment you publish."}
            </span>
          </label>
          <div className="flex flex-col gap-2">
            <button type="submit" value="draft" disabled={locked} className="btn btn-ghost justify-center">
              <Save size={15} /> {pending ? "Saving…" : status === "draft" ? "Save draft" : "Switch to draft"}
            </button>
            <button type="submit" value="published" disabled={locked} className="btn btn-primary justify-center">
              <Send size={15} /> {status === "published" ? "Update" : status === "scheduled" ? "Publish now" : "Publish"}
            </button>
            {status !== "published" && (
              <button type="button" onClick={() => setShowSchedule((v) => !v)} className="btn btn-ghost justify-center">
                <CalendarClock size={15} /> Schedule
              </button>
            )}
            {showSchedule && status !== "published" && (
              <div className="space-y-2 pt-1">
                <input type="datetime-local" aria-label="Publish date and time" className="field"
                  value={scheduleAt} onChange={(e) => setScheduleAt(e.target.value)} />
                <button type="submit" value="scheduled" disabled={locked} className="btn btn-primary w-full justify-center">
                  {status === "scheduled" ? "Update schedule" : "Schedule publication"}
                </button>
                <p className="text-xs" style={{ color: "var(--color-muted)" }}>
                  Goes live by itself within a minute of this time{timeZone && ` (${timeZone} time)`}.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="card p-4 space-y-3">
          <h3 className="text-sm font-semibold">Featured image</h3>
          <BannerField initial={post?.featured_image ?? null} onUploading={setUploading} onChange={markUnsaved} />
        </div>

        <div className="card p-4 space-y-3">
          <h3 className="text-sm font-semibold">Author</h3>
          <AuthorField names={authorNames} value={post?.author_name ?? ""} />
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
