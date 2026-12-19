import type { Metadata } from "next";
import Link from "next/link";
import {
  FileCheck2,
  Compass,
  Wrench,
  BadgeCheck,
  Scale,
  Mail,
  ArrowRight,
} from "lucide-react";
import { PolicySplitHero } from "@/components/ui/PolicySplitHero";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms and Conditions governing use of the Design Irrigation website, technical product information, counter sales, and irrigation installation services.",
};

const termSections = [
  {
    number: "01",
    icon: FileCheck2,
    title: "General Information & Website Use",
    body: `Information published on the ${siteConfig.name} website is intended for general product overview, solution discovery, and enquiry submission. By accessing this website, you agree to use its content lawfully and for legitimate commercial or personal irrigation planning.`,
  },
  {
    number: "02",
    icon: Compass,
    title: "Technical Sizing & Hydraulic Verification",
    body: "Product descriptions and technical summaries serve as planning references. Final hydraulic sizing, pipe diameters, pump head selection, pressure regulation, and electrical wiring must be confirmed for site-specific water pressure, soil infiltration, and crop or turf conditions.",
  },
  {
    number: "03",
    icon: Wrench,
    title: "Counter Sales, Installation & AMC Services",
    body: "Equipment supply, turnkey installation works, electro-mechanical water features, swimming pools, and annual maintenance contracts are executed under mutually agreed project scopes, site survey assessments, and written service terms.",
  },
  {
    number: "04",
    icon: BadgeCheck,
    title: "Quotations, Pricing & Availability",
    body: `Product availability, delivery schedules, and project quotations are confirmed individually through formal written proposals issued by our Erode Head Office or Coimbatore Branch Office via ${siteConfig.contact.salesEmail}.`,
  },
  {
    number: "05",
    icon: Scale,
    title: "Intellectual Property & Brand Assets",
    body: `All original content, design layouts, and brand marks on this site belong to ${siteConfig.legalName}. No material may be reproduced or redistributed for competing commercial use without prior written permission.`,
  },
  {
    number: "06",
    icon: Mail,
    title: "Revisions & Official Correspondence",
    body: `Design Irrigation reserves the right to update product portfolios and these Terms and Conditions as standards evolve. For clarifications, please contact ${siteConfig.contact.email} or call +91 96887 66107.`,
  },
];

export default function TermsPage() {
  return (
    <div className="bg-[#FAF8F2]">
      <PolicySplitHero
        eyebrow="Company Policies"
        titlePrefix="Terms &"
        titleAccent="Conditions"
        description="Terms governing the use of Design Irrigation product documentation, website content, counter sales, and project services."
        activeTab="terms"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {termSections.map((sec) => {
            const Icon = sec.icon;
            return (
              <div
                key={sec.number}
                className="relative overflow-hidden rounded-2xl border border-[#E6E2D5] bg-white p-7 shadow-[0_8px_28px_rgba(29,45,27,0.05)]"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-[#ECC95B]" />
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF8F2] text-[#2F462F]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-heading text-2xl font-extrabold text-[#E6E2D5]">
                    {sec.number}
                  </span>
                </div>
                <h2 className="mt-4 font-heading text-lg font-bold text-[#2F462F]">
                  {sec.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5A6558]">
                  {sec.body}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#2F462F] p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#ECC95B]">
              Official Quotations &amp; Terms
            </p>
            <h2 className="mt-1 font-heading text-xl font-bold sm:text-2xl">
              Ready to request a formal project proposal?
            </h2>
            <p className="mt-1 text-sm text-white/85">
              Connect with our engineering team for site assessment and project
              pricing.
            </p>
          </div>
          <Link
            href="/contact?subject=Project%20Quote"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#ECC95B] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-[#1D2D1B] hover:bg-[#F5D673] transition-colors"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
