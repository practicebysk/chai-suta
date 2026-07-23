"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Trash2, ArrowUp, ArrowDown, Save, X, Pencil } from "lucide-react";
import { AdminHeader, Panel } from "@/components/admin/AdminUI";
import { Input } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import ImageUploader from "@/components/admin/ImageUploader";
import Skeleton from "@/components/ui/Skeleton";
import { useToast } from "@/components/admin/Toast";
import {
  getBanners,
  addBanner,
  updateBanner,
  deleteBanner,
} from "@/services/banners";
import { deleteImageFromCloudinary } from "@/lib/cloudinary/delete";
import type { Banner } from "@/types";

const EMPTY = { image: "", imagePublicId: "", title: "", subtitle: "" };

/** Banner Management: add, edit, delete and reorder hero banners. */
export default function BannersPage() {
  const toast = useToast();
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    try {
      setBanners(await getBanners());
    } catch {
      toast("error", "Failed to load banners");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function resetForm() {
    setForm(EMPTY);
    setEditingId(null);
  }

  async function handleSave() {
    if (!form.image) return toast("error", "Please upload a banner image");
    setBusy(true);
    try {
      if (editingId) {
        await updateBanner(editingId, form);
        toast("success", "Banner updated");
      } else {
        await addBanner({ ...form, order: banners.length });
        toast("success", "Banner added");
      }
      resetForm();
      await load();
    } catch {
      toast("error", "Save failed");
    } finally {
      setBusy(false);
    }
  }

  function startEdit(b: Banner) {
    setEditingId(b.id);
    setForm({ image: b.image, imagePublicId: b.imagePublicId, title: b.title, subtitle: b.subtitle });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(b: Banner) {
    if (!confirm("Delete this banner?")) return;
    try {
      await deleteBanner(b.id);
      // Best-effort: remove the underlying Cloudinary asset too.
      await deleteImageFromCloudinary(b.imagePublicId);
      toast("success", "Banner deleted");
      await load();
    } catch {
      toast("error", "Delete failed");
    }
  }

  /** Swap the order of two adjacent banners. */
  async function move(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= banners.length) return;
    const a = banners[index];
    const b = banners[target];
    try {
      await Promise.all([
        updateBanner(a.id, { order: b.order }),
        updateBanner(b.id, { order: a.order }),
      ]);
      await load();
    } catch {
      toast("error", "Reorder failed");
    }
  }

  return (
    <div>
      <AdminHeader
        title="Banner Management"
        description="These banners rotate in the homepage hero carousel."
      />

      {/* Add / edit form */}
      <Panel title={editingId ? "Edit Banner" : "Add New Banner"}>
        <div className="grid gap-5 md:grid-cols-2">
          <ImageUploader
            folder="banners"
            value={form.image}
            onUploaded={({ url, publicId }) => {
              // Best-effort cleanup of the image being replaced.
              if (form.imagePublicId && form.imagePublicId !== publicId) {
                void deleteImageFromCloudinary(form.imagePublicId);
              }
              setForm((f) => ({ ...f, image: url, imagePublicId: publicId }));
            }}
            onCleared={() => {
              if (form.imagePublicId) void deleteImageFromCloudinary(form.imagePublicId);
              setForm((f) => ({ ...f, image: "", imagePublicId: "" }));
            }}
            label="Banner Image (landscape recommended)"
          />
          <div className="space-y-4">
            <Input
              id="btitle"
              label="Title"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="Welcome to Chai Sutta Bar"
            />
            <Input
              id="bsubtitle"
              label="Subtitle"
              value={form.subtitle}
              onChange={(e) => setForm((f) => ({ ...f, subtitle: e.target.value }))}
              placeholder="Premium chai & coffee"
            />
            <div className="flex gap-2">
              <Button loading={busy} onClick={handleSave}>
                {editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                {editingId ? "Update Banner" : "Add Banner"}
              </Button>
              {editingId && (
                <Button variant="ghost" onClick={resetForm}>
                  <X className="h-4 w-4" /> Cancel
                </Button>
              )}
            </div>
          </div>
        </div>
      </Panel>

      {/* Existing banners */}
      <h2 className="mb-4 mt-8 font-display text-lg font-semibold text-ink">
        Current Banners ({banners.length})
      </h2>
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 2 }).map((_, i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      ) : banners.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-black/10 py-12 text-center text-ink/50">
          No banners yet. Add your first one above.
        </p>
      ) : (
        <ul className="space-y-3">
          {banners.map((b, i) => (
            <li
              key={b.id}
              className="flex items-center gap-4 rounded-3xl border border-black/5 bg-white p-3 shadow-soft"
            >
              <div className="relative h-16 w-28 shrink-0 overflow-hidden rounded-2xl">
                <Image src={b.image} alt={b.title} fill className="object-cover" sizes="112px" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-ink">
                  {b.title || "Untitled banner"}
                </p>
                <p className="truncate text-sm text-ink/50">{b.subtitle}</p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => move(i, -1)}
                  disabled={i === 0}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-ink/50 hover:bg-brand-50 disabled:opacity-30"
                  aria-label="Move up"
                >
                  <ArrowUp className="h-5 w-5" />
                </button>
                <button
                  onClick={() => move(i, 1)}
                  disabled={i === banners.length - 1}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-ink/50 hover:bg-brand-50 disabled:opacity-30"
                  aria-label="Move down"
                >
                  <ArrowDown className="h-5 w-5" />
                </button>
                <button
                  onClick={() => startEdit(b)}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-brand-600 hover:bg-brand-50"
                  aria-label="Edit"
                >
                  <Pencil className="h-5 w-5" />
                </button>
                <button
                  onClick={() => handleDelete(b)}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-red-600 hover:bg-red-50"
                  aria-label="Delete"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}