import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { buildMetadata, SITE_URL, SITE_NAME } from "@/lib/seo";
import { getSettings } from "@/services/settings";

// Optimized self-hosted Google Fonts.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

/**
 * Dynamic metadata — pulls website name + favicon from Firestore so the admin
 * can update SEO branding without a redeploy. Falls back to static defaults.
 */
export async function generateMetadata(): Promise<Metadata> {
  try {
    const settings = await getSettings();
    return {
      ...buildMetadata({ title: undefined }),
      title: {
        default: `${settings.websiteName} | Premium Tea & Café`,
        template: `%s | ${settings.websiteName}`,
      },
      icons: settings.favicon
        ? { icon: settings.favicon, apple: settings.favicon }
        : undefined,
    };
  } catch {
    return buildMetadata();
  }
}

export const viewport = {
  themeColor: "#137a46",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // JSON-LD structured data for local business SEO.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CafeOrRestaurant",
    name: SITE_NAME,
    url: SITE_URL,
    servesCuisine: ["Tea", "Coffee", "Snacks"],
    priceRange: "₹₹",
  };

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
