"use client";

import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import Section from "@/components/ui/Section";
import ContactForm from "./ContactForm";
import GoogleMap from "./GoogleMap";
import { useSettings } from "@/hooks/useSettings";
import { sanitizePhone, whatsappLink } from "@/utils/format";

/** Full contact section: info cards + form + map. */
export default function ContactSection() {
  const { settings } = useSettings();

  const items = [
    {
      icon: MapPin,
      label: "Visit Us",
      value: settings.address,
      href: settings.googleMaps,
    },
    {
      icon: Phone,
      label: "Call Us",
      value: settings.phone,
      href: `tel:${sanitizePhone(settings.phone)}`,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: settings.whatsapp,
      href: whatsappLink(settings.whatsapp),
    },
    {
      icon: Mail,
      label: "Email Us",
      value: settings.email,
      href: `mailto:${settings.email}`,
    },
  ];

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Get In Touch"
      subtitle="Have a question, feedback, or just want to say hello? We'd love to hear from you."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Left: info + map */}
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {items.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href || undefined}
                target={href?.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-3xl border border-black/5 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                    {label}
                  </p>
                  <p className="truncate text-sm font-medium text-ink">{value}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="flex items-start gap-4 rounded-3xl border border-black/5 bg-white p-5 shadow-soft">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                Opening Hours
              </p>
              <p className="text-sm font-medium text-ink">Open Daily · 9:00 AM – 11:00 PM</p>
            </div>
          </div>

          <GoogleMap />
        </div>

        {/* Right: form */}
        <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-soft sm:p-8">
          <h3 className="mb-6 font-display text-2xl font-bold text-ink">
            Send Us a Message
          </h3>
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
