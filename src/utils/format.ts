import type { Timestamp } from "firebase/firestore";

/** Format a Firestore Timestamp into a human-readable date string. */
export function formatDate(ts: Timestamp | null): string {
  if (!ts) return "—";
  const date = ts.toDate();
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

/** Format a Firestore Timestamp into a human-readable time string. */
export function formatTime(ts: Timestamp | null): string {
  if (!ts) return "—";
  const date = ts.toDate();
  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Strip non-digits from a phone number for tel:/wa.me links. */
export function sanitizePhone(phone: string): string {
  return phone.replace(/[^\d]/g, "");
}

/** Build a wa.me WhatsApp link from a phone number. */
export function whatsappLink(phone: string, text?: string): string {
  const num = sanitizePhone(phone);
  const q = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${num}${q}`;
}
