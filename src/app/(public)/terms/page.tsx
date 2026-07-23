import PageHeader from "@/components/layout/PageHeader";
import { buildMetadata, SITE_NAME } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: `Terms & Conditions for using the ${SITE_NAME} website.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms & Conditions" />
      <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <p className="text-ink/60">
          Last updated: January 2026. By accessing and using the {SITE_NAME} website,
          you agree to the following terms and conditions.
        </p>

        <Section title="1. Use of Website">
          This website is provided for informational purposes. You agree to use it
          lawfully and not to misuse any features or content.
        </Section>
        <Section title="2. Intellectual Property">
          All content, logos, images, and branding on this website are the property of
          {" "}{SITE_NAME} and may not be reproduced without permission.
        </Section>
        <Section title="3. Contact Submissions">
          Information submitted through our contact form must be accurate. We reserve the
          right to respond to or decline any inquiry at our discretion.
        </Section>
        <Section title="4. Limitation of Liability">
          We strive for accuracy but do not guarantee that all information is error-free.
          {" "}{SITE_NAME} is not liable for any damages arising from use of this website.
        </Section>
        <Section title="5. External Links">
          Our website may contain links to third-party sites. We are not responsible for
          their content or practices.
        </Section>
        <Section title="6. Changes to Terms">
          We may update these terms at any time. Continued use of the website constitutes
          acceptance of the revised terms.
        </Section>
        <Section title="7. Governing Law">
          These terms are governed by the laws of India.
        </Section>
      </article>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-8">
      <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
      <p className="mt-2 leading-relaxed text-ink/70">{children}</p>
    </div>
  );
}
