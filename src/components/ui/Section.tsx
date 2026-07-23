"use client";

import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
  /** Center a heading block above the content. */
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}

/** Consistent page section wrapper with scroll-reveal animation + optional heading. */
export default function Section({
  id,
  className,
  children,
  eyebrow,
  title,
  subtitle,
}: SectionProps) {
  const { ref, visible } = useScrollAnimation<HTMLElement>();

  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        "mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24",
        "transition-all duration-700",
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
        className
      )}
    >
      {(eyebrow || title || subtitle) && (
        <div className="mx-auto mb-12 max-w-2xl text-center">
          {eyebrow && (
            <span className="mb-3 inline-block rounded-full bg-brand-100 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-700">
              {eyebrow}
            </span>
          )}
          {title && (
            <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-4 text-base leading-relaxed text-ink/60">{subtitle}</p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
