"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { AdminHeader, Panel } from "@/components/admin/AdminUI";
import { Input, Textarea } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useToast } from "@/components/admin/Toast";
import { getSettings, updateSettings } from "@/services/settings";
import type { WebsiteSettings } from "@/types";

/** Contact Information: phone, WhatsApp, email, address. */
export default function ContactInfoPage() {
  const toast = useToast();
  const [s, setS] = useState<Partial<WebsiteSettings>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getSettings()
      .then(setS)
      .catch(() => toast("error", "Failed to load"))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function bind<K extends keyof WebsiteSettings>(key: K) {
    return {
      value: (s[key] as string) ?? "",
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      ) => setS((prev) => ({ ...prev, [key]: e.target.value })),
    };
  }

  async function handleSave() {
    setSaving(true);
    try {
      await updateSettings({
        phone: s.phone,
        whatsapp: s.whatsapp,
        email: s.email,
        address: s.address,
      });
      toast("success", "Contact info saved");
    } catch {
      toast("error", "Save failed");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="text-ink/50">Loading…</p>;

  return (
    <div>
      <AdminHeader
        title="Contact Information"
        description="Used in the header, footer, floating buttons and contact page."
      />
      <Panel>
        <div className="grid gap-5 sm:grid-cols-2">
          <Input id="phone" label="Phone Number" placeholder="+91 90000 00000" {...bind("phone")} />
          <Input id="whatsapp" label="WhatsApp Number" placeholder="+91 90000 00000" {...bind("whatsapp")} />
          <Input id="email" label="Email Address" type="email" placeholder="hello@chaisuttabar.com" {...bind("email")} />
          <Textarea id="address" label="Business Address" {...bind("address")} />
        </div>
        <div className="mt-6">
          <Button size="lg" loading={saving} onClick={handleSave}>
            <Save className="h-5 w-5" /> Save Contact Info
          </Button>
        </div>
      </Panel>
    </div>
  );
}
