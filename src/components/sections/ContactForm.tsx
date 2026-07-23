"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { Input, Textarea } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { addInquiry } from "@/services/inquiries";
import { sendInquiryEmail } from "@/services/email";
import type { ContactInquiryInput } from "@/types";

type Status = "idle" | "submitting" | "success" | "error";

const EMPTY: ContactInquiryInput = { name: "", phone: "", email: "", message: "" };

/**
 * Public contact form:
 * 1. Saves the inquiry to Firestore.
 * 2. Sends an email notification via EmailJS.
 * 3. Shows a success message.
 */
export default function ContactForm() {
  const [form, setForm] = useState<ContactInquiryInput>(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<ContactInquiryInput>>({});

  function validate(): boolean {
    const next: Partial<ContactInquiryInput> = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.phone.trim()) next.phone = "Phone is required";
    else if (!/^[\d+\s()-]{7,}$/.test(form.phone)) next.phone = "Enter a valid phone";
    if (!form.email.trim()) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Enter a valid email";
    if (!form.message.trim()) next.message = "Message is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    try {
      // 1. Persist to Firestore.
      await addInquiry(form);
      // 2. Fire off email notification (non-blocking on failure).
      await sendInquiryEmail(form);
      // 3. Success.
      setStatus("success");
      setForm(EMPTY);
    } catch (err) {
      console.error("Contact form submission failed:", err);
      setStatus("error");
    }
  }

  function update(field: keyof ContactInquiryInput, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-brand-200 bg-brand-50 p-10 text-center">
        <CheckCircle2 className="h-14 w-14 text-brand-600" />
        <h3 className="font-display text-2xl font-bold text-ink">Thank You!</h3>
        <p className="max-w-sm text-ink/60">
          Your message has been received. We&apos;ll get back to you shortly.
        </p>
        <Button variant="outline" onClick={() => setStatus("idle")}>
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          id="name"
          label="Full Name"
          placeholder="John Doe"
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          error={errors.name}
        />
        <Input
          id="phone"
          label="Phone Number"
          type="tel"
          placeholder="+91 90000 00000"
          value={form.phone}
          onChange={(e) => update("phone", e.target.value)}
          error={errors.phone}
        />
      </div>
      <Input
        id="email"
        label="Email Address"
        type="email"
        placeholder="you@example.com"
        value={form.email}
        onChange={(e) => update("email", e.target.value)}
        error={errors.email}
      />
      <Textarea
        id="message"
        label="Message"
        placeholder="How can we help you?"
        value={form.message}
        onChange={(e) => update("message", e.target.value)}
        error={errors.message}
      />

      {status === "error" && (
        <div className="flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="h-5 w-5 shrink-0" />
          Something went wrong. Please try again or call us directly.
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        loading={status === "submitting"}
        className="w-full"
      >
        {status === "submitting" ? "Sending..." : "Send Message"}
        {status !== "submitting" && <Send className="h-4 w-4" />}
      </Button>
    </form>
  );
}
