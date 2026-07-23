import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/** Generates /sitemap.xml with all public routes. */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/gallery", "/contact", "/privacy-policy", "/terms"];
  return routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
