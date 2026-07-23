"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/utils/cn";
import { NAV_LINKS } from "@/utils/constants";
import { useSettings } from "@/hooks/useSettings";
import { sanitizePhone } from "@/utils/format";
import Logo from "@/components/ui/Logo";

/** Sticky, responsive site header with glassmorphism-on-scroll and mobile drawer. */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { settings } = useSettings();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile drawer on route change.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "glass shadow-soft"
          : "bg-black/35 backdrop-blur-md"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <Link href="/" aria-label={settings.websiteName}>
          <Logo logo={settings.logo} name={settings.websiteName} variant={scrolled ? "dark" : "light"} />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    scrolled
                      ? active
                        ? "bg-brand-100 text-brand-700"
                        : "text-ink/70 hover:bg-brand-50 hover:text-brand-700"
                      : active
                        ? "bg-white/20 text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]"
                        : "text-white/95 hover:bg-white/10 hover:text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${sanitizePhone(settings.phone)}`}
            className="hidden items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-700 sm:inline-flex"
          >
            <Phone className="h-4 w-4" /> Call Now
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/70 text-ink shadow-soft md:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={cn(
          "overflow-hidden border-t border-black/5 bg-white/95 backdrop-blur-xl transition-[max-height] duration-300 md:hidden",
          open ? "max-h-96" : "max-h-0"
        )}
      >
        <ul className="space-y-1 px-5 py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "block rounded-2xl px-4 py-3 text-base font-medium transition",
                  pathname === link.href
                    ? "bg-brand-100 text-brand-700"
                    : "text-ink/80 hover:bg-brand-50"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={`tel:${sanitizePhone(settings.phone)}`}
              className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-4 py-3 font-semibold text-white"
            >
              <Phone className="h-4 w-4" /> Call Now
            </a>
          </li>
        </ul>
      </div>
    </header >
  );
}
