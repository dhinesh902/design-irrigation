import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Design Irrigation explaining how enquiry and newsletter information is handled.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How Design Irrigation collects, uses, and safeguards enquiry and communication details."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-[#4B5563] sm:px-6 lg:px-8">
          <h2 className="font-heading text-xl font-bold text-[#14532D]">
            1. Information We Collect
          </h2>
          <p>
            When you submit an enquiry form, request a product datasheet, or
            subscribe to our updates, {siteConfig.legalName} collects the contact
            details you voluntarily provide—such as your name, email address,
            phone number, company name, and project description.
          </p>

          <h2 className="font-heading text-xl font-bold text-[#14532D]">
            2. How We Use Information
          </h2>
          <p>
            We use submitted details strictly to respond to product and project
            enquiries, prepare requested technical documentation, and share
            relevant irrigation updates if you opted into our newsletter. We do
            not sell personal information to third parties.
          </p>

          <h2 className="font-heading text-xl font-bold text-[#14532D]">
            3. Contact & Data Requests
          </h2>
          <p>
            To update or remove your contact details, reach us at{" "}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-semibold text-[#168AAD] hover:underline"
            >
              {siteConfig.contact.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
