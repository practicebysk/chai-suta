import PageHeader from "@/components/layout/PageHeader";
import GalleryGrid from "@/components/sections/GalleryGrid";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Gallery",
  description:
    "Explore photos of Chai Sutta Bar — our cozy café, delicious chai, coffee, and snacks.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        title="Gallery"
        subtitle="A visual journey through our flavours, ambience, and happy moments."
      />
      <GalleryGrid />
    </>
  );
}
