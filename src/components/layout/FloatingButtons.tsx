"use client";

import { Phone, MessageCircle } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";
import { sanitizePhone, whatsappLink } from "@/utils/format";

/** Fixed WhatsApp + Call floating action buttons (bottom-right). */
export default function FloatingButtons() {
  const { settings } = useSettings();

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={whatsappLink(settings.whatsapp, `Hi ${settings.websiteName}, I'd like to know more!`)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-glow transition hover:scale-110"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-sm font-medium text-ink opacity-0 shadow-soft transition group-hover:opacity-100">
          WhatsApp
        </span>
      </a>
      <a
        href={`tel:${sanitizePhone(settings.phone)}`}
        aria-label="Call us"
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-white shadow-glow transition hover:scale-110"
      >
        <Phone className="h-7 w-7" />
        <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-sm font-medium text-ink opacity-0 shadow-soft transition group-hover:opacity-100">
          Call Now
        </span>
      </a>
    </div>
  );
}
