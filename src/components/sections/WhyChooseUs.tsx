"use client";

import { motion } from "framer-motion";
import {
  Leaf,
  Coffee,
  Clock,
  Heart,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import Section from "@/components/ui/Section";
import { FEATURES } from "@/utils/constants";

// Map icon names (from constants) to Lucide components.
const ICONS: Record<string, LucideIcon> = {
  Leaf,
  Coffee,
  Clock,
  Heart,
  Sparkles,
  Users,
};

/** "Why Choose Us" grid of feature cards. */
export default function WhyChooseUs() {
  return (
    <Section
      id="why-us"
      className="bg-gradient-to-b from-cream to-brand-50/40"
      eyebrow="Why Choose Us"
      title="Crafted With Passion, Served With Love"
      subtitle="We go the extra mile to make every visit special. Here's what sets us apart."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature, i) => {
          const Icon = ICONS[feature.icon] ?? Coffee;
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group rounded-3xl border border-black/5 bg-white p-7 shadow-soft transition-all hover:-translate-y-1 hover:shadow-glow"
            >
              <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                <Icon className="h-7 w-7" />
              </span>
              <h3 className="font-display text-xl font-semibold text-ink">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">
                {feature.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
