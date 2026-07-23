import type { Metadata } from "next";

/** Canonical site URL from env (configurable per deployment). */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://chaisuttabar.com";

export const SITE_NAME =
  process.env.NEXT_PUBLIC_SITE_NAME || "Chai Sutta Bar";

const DEFAULT_TITLE = `${SITE_NAME} | Premium Tea & Café`;
const DEFAULT_DESCRIPTION =
  "Visit Chai Sutta Bar for delicious chai, coffee, snacks, and a premium café experience.";

/**
 * Build a Next.js Metadata object with consistent SEO defaults:
 * canonical URL, Open Graph tags, and Twitter cards.
 */
export function buildMetadata(overrides?: {
  title?: string;
  description?: string;
  path?: string;
}): Metadata {
  const title = overrides?.title
    ? `${overrides.title} | ${SITE_NAME}`
    : DEFAULT_TITLE;
  const description = overrides?.description || DEFAULT_DESCRIPTION;
  const url = `${SITE_URL}${overrides?.path || ""}`;
  const ogImage = `${SITE_URL}/og-image.jpg`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_IN",
      images: [{ url: ogImage, width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
