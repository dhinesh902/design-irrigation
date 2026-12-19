import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Database,
  Lock,
  Mail,
  FileText,
  Users,
  ArrowRight,
} from "lucide-react";
import { PolicySplitHero } from "@/components/ui/PolicySplitHero";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Design Irrigation explaining how enquiry, consultation, and newsletter contact information is collected, used, and safeguarded.",
};

const policySections = [
  {
    number: "01",
    icon: Database,
    title: "Information We Collect",
    body: "When you submit an enquiry form, request a product quote, or subscribe to our updates, Design Irrigation collects the contact details you voluntarily provide—such as your full name, email address, phone number, project location, and irrigation requirements.",
  },
  {
    number: "02",
    icon: FileText,
    title: "How We Use Submitted Details",
    body: "We use your contact details strictly to respond to product and project enquiries, prepare tailored hydraulic recommendations or quotations, schedule site inspections, and share relevant updates when requested. We do not sell, rent, or trade personal information to third parties.",
  },
  {
    number: "03",
    icon: Users,
    title: "Project & Counter Sale Communications",
    body: "Information shared during counter sales, site consultancy, or WhatsApp support is accessible only to authorized Design Irrigation engineering and customer support staff across our Erode Head Office and Coimbatore Branch Office.",
  },
  {
    number: "04",
    icon: Lock,
    title: "Data Security & Retention",
    body: "We maintain practical administrative and technical safeguards to protect enquiry records against unauthorized access or misuse. Contact records are retained only as long as needed to support ongoing customer service, warranties, and maintenance contracts.",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Third-Party Links & Maps",
    body: "Our website includes embedded Google Maps directions and WhatsApp links for customer convenience. Interactions with external platforms are governed by their respective privacy policies.",
  },
  {
    number: "06",
    icon: Mail,
    title: "Your Rights & Contact Requests",
    body: `You may request access, correction, or deletion of your enquiry details at any time by writing to ${siteConfig.contact.email} or calling +91 96887 66107 / +91 88705 74907.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#FAF8F2]">
      <PolicySplitHero
        eyebrow="Company Policies"
        titlePrefix="Privacy"
        titleAccent="Policy"
        description="How Design Irrigation collects, uses, and safeguards your contact and project enquiry information."
        activeTab="privacy"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {policySections.map((sec) => {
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

        {/* Bottom Contact Callout */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#2F462F] p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#ECC95B]">
              Privacy Questions
            </p>
            <h2 className="mt-1 font-heading text-xl font-bold sm:text-2xl">
              Need to update or remove your enquiry details?
            </h2>
            <p className="mt-1 text-sm text-white/85">
              Reach our team directly at{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="underline hover:text-[#ECC95B]"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#ECC95B] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-[#1D2D1B] hover:bg-[#F5D673] transition-colors"
          >
            Contact Us
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
