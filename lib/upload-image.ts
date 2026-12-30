import { createClient } from "@/lib/supabase/client";
import type { Media } from "@/lib/types";

export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
export const MAX_SOURCE_BYTES = 15 * 1024 * 1024;
const MAX_WIDTH = 1600;
const LIGHT_ENOUGH_BYTES = 400 * 1024;

/** Shrinks large pictures in the browser so they don't slow the site down. */
async function prepare(file: Blob): Promise<{ blob: Blob; width: number; height: number }> {
  const bitmap = await createImageBitmap(file);
  const original = { blob: file, width: bitmap.width, height: bitmap.height };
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

/** Stores a picture in the media library, from the browser. Throws if it can't. */
export async function uploadImage(file: Blob, folder: string, name: string): Promise<Pick<Media, "id" | "storage_path">> {
  const { blob, width, height } = await prepare(file);
  const supabase = createClient();
  const ext = blob.type.split("/")[1].replace("jpeg", "jpg");
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;

  const stored = await supabase.storage.from("media")
    .upload(path, blob, { contentType: blob.type, cacheControl: "31536000" });
  if (stored.error) throw stored.error;

  const { data: { user } } = await supabase.auth.getUser();
  const row = await supabase.from("media").insert({
    storage_path: path, mime_type: blob.type, file_size: blob.size, width, height,
    title: name, uploaded_by: user?.id ?? null,
  }).select("id, storage_path").single();
  if (row.error) throw row.error;
  return row.data;
}
