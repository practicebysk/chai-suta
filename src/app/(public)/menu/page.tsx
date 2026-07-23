import PageHeader from "@/components/layout/PageHeader";
import MenuList from "@/components/sections/MenuList";
import ZomatoCTA from "@/components/sections/ZomatoCTA";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Menu",
  description:
    "Explore the Chai Sutta Bar menu — kulhad chai, coffee, snacks and more, freshly made and fairly priced.",
  path: "/menu",
});

export default function MenuPage() {
  return (
    <>
      <PageHeader
        title="Our Menu"
        subtitle="Freshly brewed chai, rich coffee, and tasty snacks — crafted just for you."
      />
      <MenuList />
      <ZomatoCTA />
    </>
  );
}
