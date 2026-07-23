import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/** Generates /robots.txt — allows public pages, disallows the admin area. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/admin",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
