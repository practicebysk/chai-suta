"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ImageOff } from "lucide-react";
import Section from "@/components/ui/Section";
import Skeleton from "@/components/ui/Skeleton";
import { getGalleryImages } from "@/services/gallery";
import type { GalleryImage } from "@/types";

/** Home-page gallery preview — shows up to 6 recent images. */
export default function GalleryPreview() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getGalleryImages()
      .then((imgs) => setImages(imgs.slice(0, 6)))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Section
      id="gallery"
      eyebrow="Gallery"
      title="A Peek Inside Our World"
      subtitle="Moments, flavours and the cozy vibes that make Chai Sutta Bar special."
    >
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="aspect-square" />
          ))}
        </div>
      ) : images.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-black/10 py-16 text-ink/50">
          <ImageOff className="h-10 w-10" />
          <p>Gallery images coming soon.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group relative aspect-square overflow-hidden rounded-3xl shadow-soft"
            >
              <Image
                src={img.image}
                alt={img.title || "Gallery image"}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {img.title && (
                <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/80 to-transparent p-4 text-white transition-transform duration-300 group-hover:translate-y-0">
                  <p className="font-medium">{img.title}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}

      <div className="mt-10 text-center">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 rounded-full border border-brand-600 px-7 py-3 font-semibold text-brand-700 transition hover:bg-brand-50"
        >
          View Full Gallery <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </Section>
  );
}
