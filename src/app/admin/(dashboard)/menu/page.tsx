"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, Trash2, Save, X, Pencil, UtensilsCrossed } from "lucide-react";
import { AdminHeader, Panel } from "@/components/admin/AdminUI";
import { Input, Textarea } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Skeleton from "@/components/ui/Skeleton";
import { useToast } from "@/components/admin/Toast";
import {
  getMenuItems,
  addMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from "@/services/menu";
import type { MenuItem } from "@/types";

const EMPTY = { name: "", price: "", category: "", description: "" };

/** Menu Management: add / edit / delete menu items (name, price, category). */
export default function MenuAdminPage() {
  const toast = useToast();
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    try {
      setItems(await getMenuItems());
    } catch {
      toast("error", "Failed to load menu");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Suggest existing categories for quick reuse.
  const categories = useMemo(
    () => Array.from(new Set(items.map((i) => i.category).filter(Boolean))),
    [items]
  );

  function resetForm() {
    setForm(EMPTY);
    setEditingId(null);
  }

  async function handleSave() {
    if (!form.name.trim()) return toast("error", "Item name is required");
    if (!form.price.trim()) return toast("error", "Price is required");
    setBusy(true);
    try {
      if (editingId) {
        await updateMenuItem(editingId, {
          name: form.name.trim(),
          price: form.price.trim(),
          category: form.category.trim() || "Others",
          description: form.description.trim(),
        });
        toast("success", "Menu item updated");
      } else {
        await addMenuItem({
          name: form.name.trim(),
          price: form.price.trim(),
          category: form.category.trim() || "Others",
          description: form.description.trim(),
          order: items.length,
        });
        toast("success", "Menu item added");
      }
      resetForm();
      await load();
    } catch {
      toast("error", "Save failed");
    } finally {
      setBusy(false);
    }
  }

  function startEdit(item: MenuItem) {
    setEditingId(item.id);
    setForm({
      name: item.name,
      price: item.price,
      category: item.category === "Others" ? "" : item.category,
      description: item.description,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this menu item?")) return;
    try {
      await deleteMenuItem(id);
      toast("success", "Menu item deleted");
      await load();
    } catch {
      toast("error", "Delete failed");
    }
  }

  return (
    <div>
      <AdminHeader
        title="Menu Management"
        description="Add your items with name & price. They appear on the public Menu page instantly."
      />

      {/* Add / edit form */}
      <Panel title={editingId ? "Edit Item" : "Add New Item"}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="name"
            label="Item Name *"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="e.g. Masala Chai"
          />
          <Input
            id="price"
            label="Price *"
            value={form.price}
            onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
            placeholder="e.g. 20 (or 20 / 40)"
          />
          <div>
            <Input
              id="category"
              label="Category"
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              placeholder="e.g. Chai, Coffee, Snacks"
              list="menu-categories"
            />
            <datalist id="menu-categories">
              {categories.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </div>
          <Textarea
            id="description"
            label="Description (optional)"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            placeholder="Short description"
            className="min-h-[46px]"
          />
        </div>
        <div className="mt-5 flex gap-2">
          <Button loading={busy} onClick={handleSave}>
            {editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {editingId ? "Update Item" : "Add Item"}
          </Button>
          {editingId && (
            <Button variant="ghost" onClick={resetForm}>
              <X className="h-4 w-4" /> Cancel
            </Button>
          )}
        </div>
      </Panel>

      {/* Existing items */}
      <h2 className="mb-4 mt-8 font-display text-lg font-semibold text-ink">
        Menu Items ({items.length})
      </h2>
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-16" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-black/10 py-12 text-ink/50">
          <UtensilsCrossed className="h-10 w-10" />
          <p>No items yet. Add your first menu item above.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-4 rounded-3xl border border-black/5 bg-white p-4 shadow-soft"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-ink">{item.name}</p>
                  <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700">
                    {item.category}
                  </span>
                </div>
                {item.description && (
                  <p className="truncate text-sm text-ink/50">{item.description}</p>
                )}
              </div>
              <span className="shrink-0 font-display text-lg font-bold text-brand-700">
                {item.price}
              </span>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  onClick={() => startEdit(item)}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-brand-600 hover:bg-brand-50"
                  aria-label="Edit"
                >
                  <Pencil className="h-5 w-5" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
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
