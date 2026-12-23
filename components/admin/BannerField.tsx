"use client";

import { useRef, useState } from "react";
import { ImagePlus } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { mediaUrl } from "@/lib/media";
import type { Media } from "@/lib/types";

const TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_SOURCE_BYTES = 15 * 1024 * 1024;
const MAX_WIDTH = 1600;
const LIGHT_ENOUGH_BYTES = 400 * 1024;

/** Shrinks large pictures in the browser so banners don't slow the site down. */
async function prepare(file: File): Promise<{ blob: Blob; width: number; height: number }> {
  const bitmap = await createImageBitmap(file);
  const original = { blob: file as Blob, width: bitmap.width, height: bitmap.height };
  // Redrawing would freeze an animated GIF
  if (file.type === "image/gif") return original;
  if (bitmap.width <= MAX_WIDTH && file.size <= LIGHT_ENOUGH_BYTES) return original;

  const scale = Math.min(1, MAX_WIDTH / bitmap.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff"; // JPEG has no transparency
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.86));
  if (!blob || (scale === 1 && blob.size >= file.size)) return original;
  return { blob, width: canvas.width, height: canvas.height };
}

/** Banner upload with alt text. Submits "featured_image_id" and "featured_image_alt". */
export default function BannerField({ initial, onUploading, onChange }: {
  initial: Media | null;
  onUploading: (busy: boolean) => void;
  onChange: () => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState<Pick<Media, "id" | "storage_path"> | null>(initial);
  const [alt, setAlt] = useState(initial?.alt_text ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function upload(file: File) {
    setError("");
    if (!TYPES.includes(file.type)) return setError("Use a JPG, PNG, WebP or GIF picture.");
    if (file.size > MAX_SOURCE_BYTES) return setError("That picture is over 15 MB. Use a smaller one.");

    setBusy(true);
    onUploading(true);
    try {
      const { blob, width, height } = await prepare(file);
      const supabase = createClient();
      const ext = blob.type.split("/")[1].replace("jpeg", "jpg");
      const path = `banners/${crypto.randomUUID()}.${ext}`;

      const stored = await supabase.storage.from("media")
        .upload(path, blob, { contentType: blob.type, cacheControl: "31536000" });
      if (stored.error) throw stored.error;

      const { data: { user } } = await supabase.auth.getUser();
      const row = await supabase.from("media").insert({
        storage_path: path, mime_type: blob.type, file_size: blob.size, width, height,
        title: file.name, uploaded_by: user?.id ?? null,
      }).select("id, storage_path").single();
      if (row.error) throw row.error;

      setImage(row.data);
      setAlt(""); // the old description belongs to the old picture
      onChange();
    } catch (e) {
      setError(`The picture was not uploaded: ${(e as Error).message}`);
    } finally {
      setBusy(false);
      onUploading(false);
    }
  }

  return (
    <div className="space-y-3">
      <input type="hidden" name="featured_image_id" value={image?.id ?? ""} />
      <input ref={fileRef} type="file" accept={TYPES.join(",")} hidden aria-label="Banner picture"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file) upload(file);
        }} />

      {image && (
        <img src={mediaUrl(image.storage_path)} alt={alt} className="w-full rounded" />
      )}

      <div className="flex gap-2">
        <button type="button" disabled={busy} onClick={() => fileRef.current?.click()} className="btn btn-ghost">
          <ImagePlus size={15} /> {busy ? "Uploading…" : image ? "Replace" : "Upload banner"}
        </button>
        {image && !busy && (
          <button type="button" onClick={() => { setImage(null); setAlt(""); onChange(); }}
            className="btn" style={{ color: "var(--color-danger)" }}>
            Remove
          </button>
        )}
      </div>
      {error && <p role="alert" className="text-xs" style={{ color: "var(--color-danger)" }}>{error}</p>}

      {image ? (
        <div>
          <label className="label" htmlFor="featured_image_alt">Alt text</label>
          <input id="featured_image_alt" name="featured_image_alt" value={alt} maxLength={200}
            onChange={(e) => setAlt(e.target.value)} className="field" placeholder="Describe what the picture shows" />
        </div>
      ) : (
        <p className="text-xs" style={{ color: "var(--color-muted)" }}>
          Best size: 1200 × 675 pixels. Shown on the article, on blog cards and when shared.
        </p>
      )}
    </div>
  );
}
