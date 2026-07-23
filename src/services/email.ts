import emailjs from "@emailjs/browser";
import type { ContactInquiryInput } from "@/types";

/**
 * Send an email notification for a new contact inquiry via EmailJS.
 * Gracefully no-ops (returns false) if EmailJS env vars are not configured,
 * so the contact form still succeeds (data is already saved to Firestore).
 */
export async function sendInquiryEmail(
  data: ContactInquiryInput
): Promise<boolean> {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    console.warn("EmailJS not configured — skipping email notification.");
    return false;
  }

  try {
    await emailjs.send(
      serviceId,
      templateId,
      {
        from_name: data.name,
        phone: data.phone,
        email: data.email,
        message: data.message,
        submitted_at: new Date().toLocaleString(),
      },
      { publicKey }
    );
    return true;
  } catch (err) {
    console.error("EmailJS send failed:", err);
    return false;
  }
}
