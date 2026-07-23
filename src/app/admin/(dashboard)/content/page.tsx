"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { AdminHeader, Panel } from "@/components/admin/AdminUI";
import { Input, Textarea } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useToast } from "@/components/admin/Toast";
import { getSettings, updateSettings } from "@/services/settings";
import type { WebsiteSettings } from "@/types";

/** Website Content Management: hero, about, business description, footer. */
export default function ContentPage() {
  const toast = useToast();
  const [s, setS] = useState<Partial<WebsiteSettings>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getSettings()
      .then(setS)
      .catch(() => toast("error", "Failed to load content"))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function field<K extends keyof WebsiteSettings>(key: K) {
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
        heroTitle: s.heroTitle,
        heroSubtitle: s.heroSubtitle,
        aboutContent: s.aboutContent,
        businessDescription: s.businessDescription,
        footerText: s.footerText,
      });
      toast("success", "Content saved");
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
        title="Website Content"
        description="Edit the text shown across your homepage and site."
      />

      <div className="space-y-6">
        <Panel title="Hero Section">
          <div className="space-y-4">
            <Input id="heroTitle" label="Hero Title" {...field("heroTitle")} />
            <Textarea id="heroSubtitle" label="Hero Subtitle" {...field("heroSubtitle")} />
          </div>
        </Panel>

        <Panel title="About Section">
          <Textarea
            id="aboutContent"
            label="About Content"
            className="min-h-[160px]"
            {...field("aboutContent")}
          />
        </Panel>

        <Panel title="Business Description">
          <Textarea
            id="businessDescription"
            label="Short description (used for SEO & meta)"
            {...field("businessDescription")}
          />
        </Panel>

        <Panel title="Footer">
          <Textarea id="footerText" label="Footer Text" {...field("footerText")} />
        </Panel>

        <Button size="lg" loading={saving} onClick={handleSave}>
          <Save className="h-5 w-5" /> Save All Content
        </Button>
      </div>
    </div>
  );
}
