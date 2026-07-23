"use client";

import { useSettings } from "@/hooks/useSettings";

/**
 * Embedded Google Map using the business address as the search query.
 * (Keyless embed — no API key required.)
 */
export default function GoogleMap() {
  const { settings } = useSettings();
  const q = encodeURIComponent(settings.address || settings.websiteName);

  return (
    <div className="overflow-hidden rounded-3xl border border-black/5 shadow-soft">
      <iframe
        title={`${settings.websiteName} location map`}
        src={`https://maps.google.com/maps?q=${q}&output=embed`}
        width="100%"
        height="100%"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-[320px] w-full border-0 sm:h-[420px]"
        allowFullScreen
      />
    </div>
  );
}
