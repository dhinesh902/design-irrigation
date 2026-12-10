import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms and Conditions governing use of the Design Irrigation website and technical product resources.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        description="Terms governing the use of Design Irrigation product documentation, website content, and enquiry services."
        breadcrumbs={[{ label: "Terms and Conditions" }]}
      />
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-[#4B5563] sm:px-6 lg:px-8">
          <h2 className="font-heading text-xl font-bold text-[#14532D]">
            1. General Information & Technical Sizing
          </h2>
          <p>
            Information published on the {siteConfig.name} website is provided
            for general product overview and system planning. Final hydraulic
            selection, pipe sizing, pressure regulation, and electrical wiring
            must be verified for local site conditions and applicable codes.
          </p>

          <h2 className="font-heading text-xl font-bold text-[#14532D]">
            2. Intellectual Property
          </h2>
          <p>
            All trademarks, brand graphics, and original editorial content on
            this website belong to {siteConfig.legalName} unless otherwise noted.
          </p>

          <h2 className="font-heading text-xl font-bold text-[#14532D]">
            3. Enquiries & Quotations
          </h2>
          <p>
            Product availability, lead times, and project quotations are
            confirmed individually through official written proposals from our
            sales engineering team at{" "}
            <a
              href={`mailto:${siteConfig.contact.salesEmail}`}
              className="font-semibold text-[#168AAD] hover:underline"
            >
              {siteConfig.contact.salesEmail}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
