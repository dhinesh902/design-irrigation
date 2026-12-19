import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactMapCard } from "@/components/contact/ContactMapCard";
import { getWhatsAppHref, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Design Irrigation in Erode (Head Office) and Coimbatore (Branch Office). Call 9688766107 / 8870574907 or email designirrigation123@gmail.com.",
};

export default function ContactPage() {
  const { contact } = siteConfig;

  return (
    <div className="bg-[#FAF8F2]">
      {/* Top 50/50 Olive Green & Photo Split Hero Card matching Footer Palette */}
      <section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Deep Olive-Green Editorial Panel */}
          <div className="flex flex-col justify-center bg-[#354E33] px-6 py-16 text-white sm:px-12 sm:py-20 lg:px-16 lg:py-24">
            <div className="mx-auto w-full max-w-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ECC95B]">
                Contact
              </p>
              <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] leading-[1.08]">
                Get in touch with us
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
                Reach out to our Erode Head Office or Coimbatore Branch Office
                for drip irrigation materials, system design, turnkey
                execution, and technical support.
              </p>
            </div>
          </div>

          {/* Right Full-Bleed Irrigation Photo */}
          <div className="relative min-h-[260px] sm:min-h-[340px] lg:min-h-[420px]">
            <Image
              src="/images/hero-irrigation.jpg"
              alt="Design Irrigation agricultural and landscape engineering"
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Clean 3-Column "Contact us" Directory Grid */}
        <div className="border-b border-[#E5ECE8] bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#354E33] sm:text-4xl">
              Contact us
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <h3 className="font-heading text-lg font-medium text-[#354E33]">
                  Sales inquiries
                </h3>
                <a
                  href={`mailto:${contact.salesEmail}`}
                  className="mt-2 inline-block text-xs font-medium text-[#354E33] underline underline-offset-4 hover:text-[#607D4F] transition-colors sm:text-sm"
                >
                  {contact.salesEmail}
                </a>
              </div>

              <div>
                <h3 className="font-heading text-lg font-medium text-[#354E33]">
                  Customer support
                </h3>
                <a
                  href={`mailto:${contact.supportEmail}`}
                  className="mt-2 inline-block text-xs font-medium text-[#354E33] underline underline-offset-4 hover:text-[#607D4F] transition-colors sm:text-sm"
                >
                  {contact.supportEmail}
                </a>
              </div>

              <div>
                <h3 className="font-heading text-lg font-medium text-[#354E33]">
                  Direct phone lines
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-x-2 text-xs font-medium text-[#354E33] sm:text-sm">
                  <a
                    href="tel:+919688766107"
                    className="underline underline-offset-4 hover:text-[#607D4F]"
                  >
                    +91 96887 66107
                  </a>
                  <span>/</span>
                  <a
                    href="tel:+918870574907"
                    className="underline underline-offset-4 hover:text-[#607D4F]"
                  >
                    +91 88705 74907
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-heading text-lg font-medium text-[#354E33]">
                  Head Office — Erode
                </h3>
                <a
                  href={contact.headOffice.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xs font-medium text-[#354E33] underline underline-offset-4 hover:text-[#607D4F] transition-colors sm:text-sm"
                >
                  {contact.headOffice.address}
                </a>
              </div>

              <div>
                <h3 className="font-heading text-lg font-medium text-[#354E33]">
                  Branch Office — Coimbatore
                </h3>
                <a
                  href={contact.branchOffice.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xs font-medium text-[#354E33] underline underline-offset-4 hover:text-[#607D4F] transition-colors sm:text-sm"
                >
                  {contact.branchOffice.address}
                </a>
              </div>

              <div>
                <h3 className="font-heading text-lg font-medium text-[#354E33]">
                  Business hours &amp; WhatsApp
                </h3>
                <p className="mt-2 text-xs text-[#4B5563] sm:text-sm">
                  {contact.businessHours} &bull;{" "}
                  <a
                    href={getWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#354E33] underline underline-offset-4 hover:text-[#607D4F]"
                  >
                    WhatsApp Support
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Contact Form & Bottom Embedded Office Cards + Map Workspace */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-[#EAE6DA] bg-white p-8 text-sm text-[#4B5563]">
              Loading contact form...
            </div>
          }
        >
          <ContactForm
            bottomSlot={
              <div className="space-y-8">
                {/* Head Office & Branch Office Cards styled with Olive Green Footer Palette */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {/* Head Office — Erode */}
                  <div className="overflow-hidden border border-[#DCE2D7] bg-white">
                    <div className="bg-[#354E33] px-6 py-5 text-white">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#ECC95B]">
                        Head Office
                      </p>
                      <h3 className="mt-1 font-heading text-2xl font-semibold text-white">
                        Erode — Tamil Nadu
                      </h3>
                    </div>
                    <div className="px-6 py-5">
                      <p className="text-sm leading-relaxed text-[#374151]">
                        {contact.headOffice.address}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-5 text-xs font-medium text-[#354E33]">
                        <a
                          href={contact.headOffice.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-4 hover:text-[#607D4F]"
                        >
                          Open in Google Maps
                        </a>
                        <a
                          href="tel:+919688766107"
                          className="underline underline-offset-4 hover:text-[#607D4F]"
                        >
                          Call +91 96887 66107
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Branch Office — Coimbatore */}
                  <div className="overflow-hidden border border-[#DCE2D7] bg-white">
                    <div className="bg-[#607D4F] px-6 py-5 text-white">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#ECC95B]">
                        Branch Office
                      </p>
                      <h3 className="mt-1 font-heading text-2xl font-semibold text-white">
                        Coimbatore — Tamil Nadu
                      </h3>
                    </div>
                    <div className="px-6 py-5">
                      <p className="text-sm leading-relaxed text-[#374151]">
                        {contact.branchOffice.address}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-5 text-xs font-medium text-[#354E33]">
                        <a
                          href={contact.branchOffice.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-4 hover:text-[#607D4F]"
                        >
                          Open in Google Maps
                        </a>
                        <a
                          href="tel:+918870574907"
                          className="underline underline-offset-4 hover:text-[#607D4F]"
                        >
                          Call +91 88705 74907
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Interactive Google Map View */}
                <ContactMapCard />
              </div>
            }
          />
        </Suspense>
      </section>
    </div>
  );
}
