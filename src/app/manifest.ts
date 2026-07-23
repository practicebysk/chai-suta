import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/seo";

/** PWA-style web manifest. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} | Premium Tea & Café`,
    short_name: SITE_NAME,
    description:
      "Delicious chai, coffee, snacks and a premium café experience.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf7f0",
    theme_color: "#137a46",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
