import PageHeader from "@/components/layout/PageHeader";
import { buildMetadata, SITE_NAME } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_NAME} — how we collect, use, and protect your information.`,
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" />
      <article className="prose-legal mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <p className="text-ink/60">
          Last updated: January 2026. This Privacy Policy describes how {SITE_NAME}
          {" "}(&quot;we&quot;, &quot;us&quot;) collects, uses, and safeguards your information when you
          use our website or services.
        </p>

        <Section title="1. Information We Collect">
          When you submit our contact form, we collect your name, phone number, email
          address, and message. We do not collect payment information through this website.
        </Section>
        <Section title="2. How We Use Your Information">
          We use your information solely to respond to your inquiries, improve our
          services, and communicate relevant updates. We never sell your data.
        </Section>
        <Section title="3. Data Storage">
          Your inquiry data is stored securely using Google Firebase (Firestore).
          Access is restricted to authorized administrators only.
        </Section>
        <Section title="4. Cookies">
          Our website may use essential cookies to ensure proper functionality.
          We do not use tracking cookies for advertising.
        </Section>
        <Section title="5. Third-Party Services">
          We use trusted third parties such as Firebase and EmailJS to operate our
          website. These providers process data according to their own privacy policies.
        </Section>
        <Section title="6. Your Rights">
          You may request access to, correction of, or deletion of your personal data
          at any time by contacting us.
        </Section>
        <Section title="7. Contact Us">
          For any privacy-related questions, please reach out via our Contact page.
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
