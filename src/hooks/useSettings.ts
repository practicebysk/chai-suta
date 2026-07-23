"use client";

import { useEffect, useState } from "react";
import { getSettings, DEFAULT_SETTINGS } from "@/services/settings";
import type { WebsiteSettings } from "@/types";

/**
 * Client hook to load website settings (logo, contact info, social links…).
 * Falls back to DEFAULT_SETTINGS on error so UI never breaks.
 */
export function useSettings() {
  const [settings, setSettings] = useState<WebsiteSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getSettings()
      .then((s) => mounted && setSettings(s))
      .catch((e) => console.error("Failed to load settings:", e))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  return { settings, loading };
}
