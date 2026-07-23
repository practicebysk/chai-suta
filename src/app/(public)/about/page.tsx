import About from "@/components/sections/About";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Reviews from "@/components/sections/Reviews";
import PageHeader from "@/components/layout/PageHeader";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn the story behind Chai Sutta Bar — our passion for authentic chai, quality ingredients, and a cozy café experience.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        subtitle="Our story, our passion, and the people behind your favourite cup of chai."
      />
      <About />
      <WhyChooseUs />
      <Reviews />
    </>
  );
}
