"use client";

import Link from "next/link";
import { Instagram, Facebook, MapPin, Phone, Mail, Utensils } from "lucide-react";
import { NAV_LINKS } from "@/utils/constants";
import { useSettings } from "@/hooks/useSettings";
import { sanitizePhone } from "@/utils/format";
import Logo from "@/components/ui/Logo";

/** Site footer with brand, quick links, contact info and social links. */
export default function Footer() {
  const { settings } = useSettings();
  const year = 2025; // Static build year; avoids hydration mismatch from new Date().

  const socials = [
    { href: settings.instagram, icon: Instagram, label: "Instagram" },
    { href: settings.facebook, icon: Facebook, label: "Facebook" },
    { href: settings.zomato, icon: Utensils, label: "Zomato" },
  ].filter((s) => s.href);

  return (
    <footer className="mt-10 bg-ink text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="space-y-4">
          <Logo logo={settings.logo} name={settings.websiteName} variant="light" />
          <p className="text-sm leading-relaxed text-white/60">
            {settings.footerText}
          </p>
          <div className="flex gap-3">
            {socials.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-brand-600"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-4 font-display text-lg font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-brand-300">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy-policy" className="transition hover:text-brand-300">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition hover:text-brand-300">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 font-display text-lg font-semibold text-white">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" />
              <span>{settings.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-brand-300" />
              <a href={`tel:${sanitizePhone(settings.phone)}`} className="hover:text-brand-300">
                {settings.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-brand-300" />
              <a href={`mailto:${settings.email}`} className="hover:text-brand-300">
                {settings.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Hours / CTA */}
        <div>
          <h3 className="mb-4 font-display text-lg font-semibold text-white">Visit Us</h3>
          <p className="text-sm text-white/60">
            Open daily — come experience the perfect cup of chai in a cozy, welcoming space.
          </p>
          {settings.googleMaps && (
            <a
              href={settings.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              <MapPin className="h-4 w-4" /> Get Directions
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-sm text-white/50">
        © {year} {settings.websiteName}. All rights reserved.
      </div>
    </footer>
  );
}
