import { Suspense } from "react";
import type { Metadata } from "next";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { getWhatsAppHref, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Design Irrigation for product quotes, agricultural and landscape irrigation system design, technical datasheets, or WhatsApp consultation.",
};

export default function ContactPage() {
  const { contact } = siteConfig;

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Connect With Design Irrigation"
        description="Speak with our team about product selection, custom hydraulic layouts, smart irrigation upgrades, or commercial quotes."
        image="/images/cta-landscape.jpg"
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <section className="bg-[#F5F8F5] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Contact Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-[#E2EBE2] bg-white p-8 text-sm text-[#4B5563]">
                    Loading enquiry form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            {/* Direct Contact Details & WhatsApp */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-[#E2EBE2] bg-white p-6 sm:p-8 shadow-sm space-y-6">
                <h2 className="font-heading text-xl font-bold text-[#14532D]">
                  Direct Contact Information
                </h2>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F8F5] text-[#14532D]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#14532D]">
                        Office Address
                      </p>
                      <p className="mt-0.5 text-[#4B5563]">
                        {contact.address.line1}
                        <br />
                        {contact.address.line2}
                        <br />
                        {contact.address.cityStateZip},{" "}
                        {contact.address.country}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F8F5] text-[#14532D]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#14532D]">Email</p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="mt-0.5 block text-[#168AAD] hover:underline"
                      >
                        {contact.email}
                      </a>
                      <a
                        href={`mailto:${contact.salesEmail}`}
                        className="mt-0.5 block text-xs text-[#4B5563] hover:text-[#14532D]"
                      >
                        Sales: {contact.salesEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F8F5] text-[#14532D]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#14532D]">Phone</p>
                      <a
                        href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                        className="mt-0.5 block text-[#4B5563] hover:text-[#14532D]"
                      >
                        {contact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F8F5] text-[#14532D]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#14532D]">
                        Business Hours
                      </p>
                      <p className="mt-0.5 text-[#4B5563]">
                        {contact.businessHours}
                      </p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <div className="border-t border-[#E2EBE2] pt-5">
                  <a
                    href={getWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#22A447] px-5 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1b8a3b] transition-colors"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Chat Directly on WhatsApp
                  </a>
                </div>
              </div>

              {/* Google Maps Integration */}
              <div className="overflow-hidden rounded-2xl border border-[#E2EBE2] bg-white shadow-sm">
                <div className="border-b border-[#E2EBE2] px-5 py-3">
                  <h3 className="font-heading text-sm font-bold text-[#14532D]">
                    Location Map
                  </h3>
                </div>
                <div className="relative h-64 w-full bg-[#F5F8F5]">
                  <iframe
                    title="Design Irrigation Office Location Map"
                    src={contact.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
