import type { Timestamp } from "firebase/firestore";

/**
 * Central type definitions mirroring the Firestore data model.
 * Every collection document has a matching interface here.
 */

/** Firestore `website_settings` document (single doc, id: "main"). */
export interface WebsiteSettings {
  websiteName: string;
  logo: string;
  /** Cloudinary public_id for `logo`, used to delete the old asset on replace. */
  logoPublicId?: string;
  favicon: string;
  /** Cloudinary public_id for `favicon`, used to delete the old asset on replace. */
  faviconPublicId?: string;
  heroTitle: string;
  heroSubtitle: string;
  aboutContent: string;
  businessDescription: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  instagram: string;
  facebook: string;
  googleMaps: string;
  zomato: string;
  websiteUrl: string;
  footerText: string;
}

/** Firestore `banners` collection document. */
export interface Banner {
  id: string;
  image: string;
  /** Cloudinary public_id for `image`, used to delete the asset from Cloudinary. */
  imagePublicId: string;
  title: string;
  subtitle: string;
  order: number;
}

/** Payload used when creating/updating a banner (no id). */
export type BannerInput = Omit<Banner, "id">;

/** Firestore `gallery` collection document. */
export interface GalleryImage {
  id: string;
  image: string;
  /** Cloudinary public_id for `image`, used to delete the asset from Cloudinary. */
  imagePublicId: string;
  title: string;
  createdAt: Timestamp | null;
}

export type GalleryImageInput = {
  image: string;
  imagePublicId: string;
  title: string;
};

/** Firestore `contact_inquiries` collection document. */
export interface ContactInquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  createdAt: Timestamp | null;
}

export type ContactInquiryInput = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

/** Firestore `menu` collection document (admin-managed menu item). */
export interface MenuItem {
  id: string;
  name: string;
  /** Stored as a string so admins can enter "40", "₹40" or "40 / 70". */
  price: string;
  /** Grouping category, e.g. "Chai", "Coffee", "Snacks". */
  category: string;
  description: string;
  order: number;
  createdAt: Timestamp | null;
}

export type MenuItemInput = {
  name: string;
  price: string;
  category: string;
  description: string;
  order?: number;
};

/** Static customer review (curated in content, not admin-managed by default). */
export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  location?: string;
}