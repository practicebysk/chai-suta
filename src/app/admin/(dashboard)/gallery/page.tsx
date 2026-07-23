"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Trash2, X, Pencil, Check } from "lucide-react";
import { AdminHeader, Panel } from "@/components/admin/AdminUI";
import { Input } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import ImageUploader from "@/components/admin/ImageUploader";
import Skeleton from "@/components/ui/Skeleton";
import { useToast } from "@/components/admin/Toast";
import {
  getGalleryImages,
  addGalleryImage,
  updateGalleryImage,
  deleteGalleryImage,
} from "@/services/gallery";
import { deleteImageFromCloudinary } from "@/lib/cloudinary/delete";
import type { GalleryImage } from "@/types";

/** Gallery Management: upload, edit title, preview and delete images. */
export default function GalleryAdminPage() {
  const toast = useToast();
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [newImage, setNewImage] = useState("");
  const [newImagePublicId, setNewImagePublicId] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [busy, setBusy] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");

  async function load() {
    setLoading(true);
    try {
      setImages(await getGalleryImages());
    } catch {
      toast("error", "Failed to load gallery");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleAdd() {
    if (!newImage) return toast("error", "Please upload an image first");
    setBusy(true);
    try {
      await addGalleryImage({ image: newImage, imagePublicId: newImagePublicId, title: newTitle });
      setNewImage("");
      setNewImagePublicId("");
      setNewTitle("");
      toast("success", "Image added to gallery");
      await load();
    } catch {
      toast("error", "Add failed");
    } finally {
      setBusy(false);
    }
  }

  async function saveTitle(id: string) {
    try {
      await updateGalleryImage(id, { title: editTitle });
      setEditId(null);
      toast("success", "Title updated");
      await load();
    } catch {
      toast("error", "Update failed");
    }
  }

  async function handleDelete(img: GalleryImage) {
    if (!confirm("Delete this image?")) return;
    try {
      await deleteGalleryImage(img.id);
      // Best-effort: remove the underlying Cloudinary asset too.
      await deleteImageFromCloudinary(img.imagePublicId);
      toast("success", "Image deleted");
      await load();
    } catch {
      toast("error", "Delete failed");
    }
  }

  return (
    <div>
      <AdminHeader
        title="Gallery Management"
        description="Upload photos, edit titles and manage your gallery."
      />

      <Panel title="Upload New Image">
        <div className="grid gap-5 md:grid-cols-2">
          <ImageUploader
            folder="gallery"
            value={newImage}
            aspect="aspect-square"
            onUploaded={({ url, publicId }) => {
              // Best-effort cleanup if the admin replaces the image before saving.
              if (newImagePublicId && newImagePublicId !== publicId) {
                void deleteImageFromCloudinary(newImagePublicId);
              }
              setNewImage(url);
              setNewImagePublicId(publicId);
            }}
            onCleared={() => {
              if (newImagePublicId) void deleteImageFromCloudinary(newImagePublicId);
              setNewImage("");
              setNewImagePublicId("");
            }}
            label="Gallery Image"
          />
          <div className="space-y-4">
            <Input
              id="gtitle"
              label="Image Title (optional)"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. Signature Masala Chai"
            />
            <Button loading={busy} onClick={handleAdd}>
              <Plus className="h-4 w-4" /> Add to Gallery
            </Button>
          </div>
        </div>
      </Panel>

      <h2 className="mb-4 mt-8 font-display text-lg font-semibold text-ink">
        Gallery Images ({images.length})
      </h2>
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="aspect-square" />
          ))}
        </div>
      ) : images.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-black/10 py-12 text-center text-ink/50">
          No images yet.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img) => (
            <div
              key={img.id}
              className="overflow-hidden rounded-3xl border border-black/5 bg-white shadow-soft"
            >
              <div className="relative aspect-square">
                <Image
                  src={img.image}
                  alt={img.title || "Gallery image"}
                  fill
                  className="object-cover"
                  sizes="(max-width:640px) 100vw, 33vw"
                />
                <button
                  onClick={() => handleDelete(img)}
                  className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-red-600 shadow-soft transition hover:bg-red-600 hover:text-white"
                  aria-label="Delete image"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="p-3">
                {editId === img.id ? (
                  <div className="flex items-center gap-2">
                    <input
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full rounded-xl border border-black/10 px-3 py-1.5 text-sm focus:border-brand-500 focus:outline-none"
                      autoFocus
                    />
                    <button
                      onClick={() => saveTitle(img.id)}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white"
                      aria-label="Save title"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setEditId(null)}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/5 text-ink/60"
                      aria-label="Cancel"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-medium text-ink">
                      {img.title || <span className="text-ink/40">Untitled</span>}
                    </p>
                    <button
                      onClick={() => {
                        setEditId(img.id);
                        setEditTitle(img.title);
                      }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-brand-600 hover:bg-brand-50"
                      aria-label="Edit title"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}