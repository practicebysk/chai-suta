import type { Review } from "@/types";

/** Public navigation links used by header + footer. */
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

/** "Why Choose Us" feature list (curated content). */
export const FEATURES = [
  {
    icon: "Leaf",
    title: "Fresh & Authentic",
    description:
      "Handpicked ingredients and traditional recipes for that perfect kulhad chai taste.",
  },
  {
    icon: "Coffee",
    title: "Premium Quality",
    description:
      "From masala chai to specialty coffee — crafted by experts who love what they do.",
  },
  {
    icon: "Clock",
    title: "Quick Service",
    description:
      "Fast, friendly service so you spend less time waiting and more time enjoying.",
  },
  {
    icon: "Heart",
    title: "Cozy Ambience",
    description:
      "A warm, welcoming space designed for conversations, work, and good times.",
  },
  {
    icon: "Sparkles",
    title: "Hygienic & Clean",
    description:
      "Spotless kitchen and dining area — your health and comfort come first.",
  },
  {
    icon: "Users",
    title: "Loved by Locals",
    description:
      "Thousands of happy customers who keep coming back for more every day.",
  },
] as const;

/** Curated customer reviews shown on the home page. */
export const REVIEWS: Review[] = [
  {
    id: "1",
    name: "Aarav Mehta",
    rating: 5,
    location: "Regular Customer",
    text: "The best kulhad chai in town! The ambience is perfect for hanging out with friends. Highly recommended.",
  },
  {
    id: "2",
    name: "Priya Sharma",
    rating: 5,
    location: "Food Blogger",
    text: "Amazing coffee and snacks. The staff is super friendly and the place is always clean. My go-to cafe!",
  },
  {
    id: "3",
    name: "Rohan Desai",
    rating: 5,
    location: "Local Guide",
    text: "Great vibes, great chai, great prices. What more could you ask for? A must-visit spot.",
  },
  {
    id: "4",
    name: "Sneha Patel",
    rating: 4,
    location: "Regular Customer",
    text: "Cozy little cafe with delicious masala chai. Perfect place to relax after a long day.",
  },
];
