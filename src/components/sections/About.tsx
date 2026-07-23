"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Leaf } from "lucide-react";
import Section from "@/components/ui/Section";
import { useSettings } from "@/hooks/useSettings";

/** About section shown on the home page. */
export default function About() {
  const { settings } = useSettings();

  return (
    <Section id="about">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-soft">
            <Image
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80"
              alt="Freshly brewed chai"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-soft">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-100 text-brand-700">
              <Leaf className="h-6 w-6" />
            </span>
            <div>
              <p className="font-display text-xl font-bold text-ink">100%</p>
              <p className="text-xs text-ink/60">Fresh &amp; Natural</p>
            </div>
          </div>
        </motion.div>

        <div>
          <span className="mb-3 inline-block rounded-full bg-brand-100 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-700">
            About Us
          </span>
          <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
            Where Every Cup Tells a Story
          </h2>
          <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-ink/70">
            {settings.aboutContent}
          </p>
          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-soft transition hover:bg-brand-700"
          >
            Learn More <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
