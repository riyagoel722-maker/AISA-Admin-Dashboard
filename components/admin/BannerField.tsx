"use client";

import { useRef, useState } from "react";
import { ImagePlus } from "lucide-react";
import { IMAGE_TYPES, MAX_SOURCE_BYTES, uploadImage } from "@/lib/upload-image";
import { mediaUrl } from "@/lib/media";
import type { Media } from "@/lib/types";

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
    if (!IMAGE_TYPES.includes(file.type)) return setError("Use a JPG, PNG, WebP or GIF picture.");
    if (file.size > MAX_SOURCE_BYTES) return setError("That picture is over 15 MB. Use a smaller one.");

    setBusy(true);
    onUploading(true);
    try {
      setImage(await uploadImage(file, "banners", file.name));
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
      <input ref={fileRef} type="file" accept={IMAGE_TYPES.join(",")} hidden aria-label="Banner picture"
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
