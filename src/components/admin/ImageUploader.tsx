"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { UploadCloud, X, Loader2 } from "lucide-react";
import { uploadImageToCloudinary, type CloudinaryUploadResult } from "@/lib/cloudinary/upload";
import { cn } from "@/utils/cn";

interface ImageUploaderProps {
  /** Current image URL (for preview / replace). */
  value?: string;
  /** Cloudinary folder to upload into (e.g. "banners"). */
  folder: string;
  /** Called with the Cloudinary URL + public_id after a successful upload. */
  onUploaded: (result: CloudinaryUploadResult) => void;
  /** Called when the user clears the image. */
  onCleared?: () => void;
  label?: string;
  className?: string;
  /** Preview aspect ratio class, e.g. "aspect-video" or "aspect-square". */
  aspect?: string;
}

/**
 * Reusable image uploader with live preview, upload progress, replace & clear.
 * Handles Upload / Preview / Replace / Delete-from-UI.
 */
export default function ImageUploader({
  value,
  folder,
  onUploaded,
  onCleared,
  label = "Upload Image",
  className,
  aspect = "aspect-video",
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File) {
    setError(null);
    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be under 5MB.");
      return;
    }
    setUploading(true);
    try {
      const result = await uploadImageToCloudinary(file, folder);
      onUploaded(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <p className="text-sm font-medium text-ink/80">{label}</p>
      )}

      {value ? (
        <div className={cn("group relative overflow-hidden rounded-2xl border border-black/10", aspect)}>
          <Image src={value} alt="Preview" fill className="object-cover" sizes="400px" />
          <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/50 opacity-0 transition group-hover:opacity-100">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink"
            >
              Replace
            </button>
            {onCleared && (
              <button
                type="button"
                onClick={onCleared}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-white"
                aria-label="Remove image"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          {uploading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-white">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className={cn(
            "flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-brand-300 bg-brand-50/50 text-brand-700 transition hover:bg-brand-50",
            aspect
          )}
        >
          {uploading ? (
            <Loader2 className="h-8 w-8 animate-spin" />
          ) : (
            <UploadCloud className="h-8 w-8" />
          )}
          <span className="text-sm font-medium">
            {uploading ? "Uploading..." : "Click to upload"}
          </span>
          <span className="text-xs text-ink/40">PNG, JPG up to 5MB</span>
        </button>
      )}

      {error && <p className="text-xs text-red-600">{error}</p>}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = "";
        }}
      />
    </div>
  );
}