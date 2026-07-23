import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import GalleryPreview from "@/components/sections/GalleryPreview";
import Reviews from "@/components/sections/Reviews";
import ContactSection from "@/components/sections/ContactSection";
import ZomatoCTA from "@/components/sections/ZomatoCTA";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ path: "/" });

/** Home page — assembles all home sections in order. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <WhyChooseUs />
      <GalleryPreview />
      <ZomatoCTA />
      <Reviews />
      <ContactSection />
    </>
  );
}
