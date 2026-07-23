"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { AdminHeader, Panel } from "@/components/admin/AdminUI";
import { Input } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import ImageUploader from "@/components/admin/ImageUploader";
import { useToast } from "@/components/admin/Toast";
import { getSettings, updateSettings } from "@/services/settings";
import { deleteImageFromCloudinary } from "@/lib/cloudinary/delete";
import type { WebsiteSettings } from "@/types";

/** Brand Management: website name, logo, favicon. */
export default function BrandPage() {
  const toast = useToast();
  const [settings, setSettings] = useState<Partial<WebsiteSettings>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getSettings()
      .then(setSettings)
      .catch(() => toast("error", "Failed to load settings"))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function save(patch: Partial<WebsiteSettings>) {
    setSaving(true);
    try {
      await updateSettings(patch);
      setSettings((s) => ({ ...s, ...patch }));
      toast("success", "Brand settings saved");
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
        title="Brand Management"
        description="Your logo, favicon and website name update across the whole site."
      />

      <div className="space-y-6">
        <Panel title="Website Name">
          <div className="flex flex-wrap items-end gap-4">
            <Input
              id="websiteName"
              className="max-w-sm"
              value={settings.websiteName ?? ""}
              onChange={(e) =>
                setSettings((s) => ({ ...s, websiteName: e.target.value }))
              }
              placeholder="Chai Sutta Bar"
            />
            <Button
              loading={saving}
              onClick={() => save({ websiteName: settings.websiteName })}
            >
              <Save className="h-4 w-4" /> Save
            </Button>
          </div>
        </Panel>

        <div className="grid gap-6 sm:grid-cols-2">
          <Panel title="Website Logo">
            <ImageUploader
              folder="brand"
              value={settings.logo}
              aspect="aspect-video"
              label="Logo (updates header, footer & login)"
              onUploaded={({ url, publicId }) => {
                const previousPublicId = settings.logoPublicId;
                save({ logo: url, logoPublicId: publicId }).then(() => {
                  if (previousPublicId && previousPublicId !== publicId) {
                    void deleteImageFromCloudinary(previousPublicId);
                  }
                });
              }}
              onCleared={() => {
                const previousPublicId = settings.logoPublicId;
                save({ logo: "", logoPublicId: "" }).then(() => {
                  if (previousPublicId) void deleteImageFromCloudinary(previousPublicId);
                });
              }}
            />
          </Panel>

          <Panel title="Favicon">
            <ImageUploader
              folder="brand"
              value={settings.favicon}
              aspect="aspect-square"
              label="Favicon (browser tab icon)"
              onUploaded={({ url, publicId }) => {
                const previousPublicId = settings.faviconPublicId;
                save({ favicon: url, faviconPublicId: publicId }).then(() => {
                  if (previousPublicId && previousPublicId !== publicId) {
                    void deleteImageFromCloudinary(previousPublicId);
                  }
                });
              }}
              onCleared={() => {
                const previousPublicId = settings.faviconPublicId;
                save({ favicon: "", faviconPublicId: "" }).then(() => {
                  if (previousPublicId) void deleteImageFromCloudinary(previousPublicId);
                });
              }}
            />
          </Panel>
        </div>
      </div>
    </div>
  );
}