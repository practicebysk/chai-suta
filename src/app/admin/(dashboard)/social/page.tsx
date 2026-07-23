"use client";

import { useEffect, useState } from "react";
import { Save, Instagram, Facebook, MapPin, Utensils, Globe } from "lucide-react";
import { AdminHeader, Panel } from "@/components/admin/AdminUI";
import { Input } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useToast } from "@/components/admin/Toast";
import { getSettings, updateSettings } from "@/services/settings";
import type { WebsiteSettings } from "@/types";

const FIELDS: { key: keyof WebsiteSettings; label: string; icon: typeof Globe; placeholder: string }[] = [
  { key: "instagram", label: "Instagram", icon: Instagram, placeholder: "https://instagram.com/…" },
  { key: "facebook", label: "Facebook", icon: Facebook, placeholder: "https://facebook.com/…" },
  { key: "googleMaps", label: "Google Maps", icon: MapPin, placeholder: "https://maps.google.com/…" },
  { key: "zomato", label: "Zomato", icon: Utensils, placeholder: "https://zomato.com/…" },
  { key: "websiteUrl", label: "Website URL", icon: Globe, placeholder: "https://chaisuttabar.com" },
];

/** Social Links: Instagram, Facebook, Google Maps, Zomato, Website URL. */
export default function SocialPage() {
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

  async function handleSave() {
    setSaving(true);
    try {
      await updateSettings({
        instagram: s.instagram,
        facebook: s.facebook,
        googleMaps: s.googleMaps,
        zomato: s.zomato,
        websiteUrl: s.websiteUrl,
      });
      toast("success", "Social links saved");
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
        title="Social Links"
        description="These power the footer icons, floating buttons and 'Find Us' links."
      />
      <Panel>
        <div className="space-y-5">
          {FIELDS.map(({ key, label, icon: Icon, placeholder }) => (
            <div key={key} className="relative">
              <Icon className="pointer-events-none absolute left-4 top-[42px] h-5 w-5 text-ink/40" />
              <Input
                id={key}
                label={label}
                className="pl-12"
                placeholder={placeholder}
                value={(s[key] as string) ?? ""}
                onChange={(e) => setS((prev) => ({ ...prev, [key]: e.target.value }))}
              />
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Button size="lg" loading={saving} onClick={handleSave}>
            <Save className="h-5 w-5" /> Save Social Links
          </Button>
        </div>
      </Panel>
    </div>
  );
}
