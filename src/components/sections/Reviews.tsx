"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Section from "@/components/ui/Section";
import { REVIEWS } from "@/utils/constants";

/** Customer reviews / testimonials section. */
export default function Reviews() {
  return (
    <Section
      id="reviews"
      className="bg-gradient-to-b from-brand-50/40 to-cream"
      eyebrow="Reviews"
      title="Loved by Thousands of Chai Lovers"
      subtitle="Don't just take our word for it — here's what our happy customers say."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {REVIEWS.map((review, i) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="relative rounded-3xl border border-black/5 bg-white p-7 shadow-soft"
          >
            <Quote className="absolute right-6 top-6 h-8 w-8 text-brand-100" />
            <div className="mb-4 flex gap-1">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star
                  key={s}
                  className={`h-4 w-4 ${
                    s < review.rating
                      ? "fill-accent-400 text-accent-400"
                      : "text-black/15"
                  }`}
                />
              ))}
            </div>
            <p className="text-sm leading-relaxed text-ink/70">“{review.text}”</p>
            <div className="mt-6 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 font-display text-lg font-bold text-white">
                {review.name.charAt(0)}
              </span>
              <div>
                <p className="font-semibold text-ink">{review.name}</p>
                {review.location && (
                  <p className="text-xs text-ink/50">{review.location}</p>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
