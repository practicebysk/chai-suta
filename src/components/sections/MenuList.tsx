"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { UtensilsCrossed } from "lucide-react";
import Skeleton from "@/components/ui/Skeleton";
import { getMenuItems } from "@/services/menu";
import type { MenuItem } from "@/types";

/** Format a raw price value with a ₹ prefix if it's purely numeric. */
function displayPrice(price: string): string {
  const p = price.trim();
  if (!p) return "";
  return /^\d+(\.\d+)?$/.test(p) ? `₹${p}` : p;
}

/** Client-side menu, fetched from Firestore and grouped by category. */
export default function MenuList() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMenuItems()
      .then(setItems)
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  // Group items by category, preserving order.
  const grouped = useMemo(() => {
    const map = new Map<string, MenuItem[]>();
    for (const item of items) {
      const key = item.category || "Others";
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(item);
    }
    return Array.from(map.entries());
  }, [items]);

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-4 px-5 py-16 sm:px-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-20" />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-3 px-5 py-24 text-ink/50">
        <UtensilsCrossed className="h-12 w-12" />
        <p>Our menu is being prepared. Please check back soon!</p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8">
      <div className="space-y-12">
        {grouped.map(([category, list]) => (
          <div key={category}>
            <div className="mb-6 flex items-center gap-4">
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {category}
              </h2>
              <span className="h-px flex-1 bg-gradient-to-r from-brand-300 to-transparent" />
            </div>

            <ul className="space-y-3">
              {list.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: (i % 8) * 0.04 }}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-black/5 bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow sm:p-5"
                >
                  <div className="min-w-0">
                    <p className="font-display text-lg font-semibold text-ink">
                      {item.name}
                    </p>
                    {item.description && (
                      <p className="mt-0.5 text-sm text-ink/55">{item.description}</p>
                    )}
                  </div>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-brand-50 px-4 py-1.5 font-display text-lg font-bold text-brand-700">
                    {displayPrice(item.price)}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
