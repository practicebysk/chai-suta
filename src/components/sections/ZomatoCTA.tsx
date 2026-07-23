"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bike, Star } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";

/**
 * Focused "Order on Zomato" call-to-action banner.
 * Only renders when a Zomato link is configured in settings.
 */
export default function ZomatoCTA() {
  const { settings } = useSettings();
  if (!settings.zomato) return null;

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#e23744] to-[#b81d29] px-6 py-10 shadow-glow sm:px-12 sm:py-14"
      >
        {/* Decorative glows */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-black/10 blur-2xl" />

        <div className="relative flex flex-col items-center gap-8 text-center text-white lg:flex-row lg:justify-between lg:text-left">
          <div>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest backdrop-blur">
              <Bike className="h-4 w-4" /> Order Online
            </span>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Craving Chai? Order on Zomato!
            </h2>
            <p className="mt-3 max-w-xl text-white/85">
              Get your favourite chai, coffee and snacks delivered hot to your
              doorstep. Fast delivery, same great taste.
            </p>
            <div className="mt-4 flex items-center justify-center gap-2 lg:justify-start">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-300 text-yellow-300" />
                ))}
              </div>
              <span className="text-sm text-white/80">Rated by happy customers</span>
            </div>
          </div>

          <a
            href={settings.zomato}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-8 py-4 text-lg font-bold text-[#e23744] shadow-soft transition hover:scale-105"
          >
            Order Now
            <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
