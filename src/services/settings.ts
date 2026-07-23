import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import type { WebsiteSettings } from "@/types";

/** The website_settings collection stores a single document. */
const SETTINGS_DOC = doc(db, "website_settings", "main");

/**
 * Sensible defaults so the site renders fully even before an admin
 * has configured anything (first deploy / empty Firestore).
 */
export const DEFAULT_SETTINGS: WebsiteSettings = {
  websiteName: process.env.NEXT_PUBLIC_SITE_NAME || "Chai Sutta Bar",
  logo: "",
  favicon: "",
  heroTitle: "Chai Sutta Bar",
  heroSubtitle:
    "Premium chai, coffee, snacks & a cozy cafe experience — brewed fresh, served with love.",
  aboutContent:
    "Chai Sutta Bar is where tradition meets taste. We serve authentic kulhad chai, rich coffee, and delicious snacks in a warm, welcoming space. From our signature masala chai to modern cafe favourites, every cup is crafted to bring people together.",
  businessDescription:
    "A premium tea & cafe destination serving handcrafted chai, coffee, and snacks.",
  phone: "+91 90000 00000",
  whatsapp: "+91 90000 00000",
  email: "hello@chaisuttabar.com",
  address: "123 Cafe Street, Your City, India",
  instagram: "https://instagram.com/chaisuttabar",
  facebook: "https://facebook.com/chaisuttabar",
  googleMaps: "https://maps.google.com/?q=Chai+Sutta+Bar",
  zomato: "https://zomato.com",
  websiteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://chaisuttabar.com",
  footerText: "Serving happiness one cup at a time.",
};

/** Fetch website settings, merged over defaults (never returns undefined fields). */
export async function getSettings(): Promise<WebsiteSettings> {
  const snap = await getDoc(SETTINGS_DOC);
  if (!snap.exists()) return DEFAULT_SETTINGS;
  return { ...DEFAULT_SETTINGS, ...(snap.data() as Partial<WebsiteSettings>) };
}

/** Create or update (merge) website settings. */
export async function updateSettings(
  data: Partial<WebsiteSettings>
): Promise<void> {
  await setDoc(SETTINGS_DOC, data, { merge: true });
}
