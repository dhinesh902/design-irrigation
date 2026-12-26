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
    <div className="bg-[#F2F7FA]">
      {/* Top 50/50 Olive Green & Photo Split Hero Card matching Footer Palette */}
      <section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Deep Olive-Green Editorial Panel */}
          <div className="flex flex-col justify-center bg-[#26619C] px-6 py-16 text-white sm:px-12 sm:py-20 lg:px-16 lg:py-24">
            <div className="mx-auto w-full max-w-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#CBE3F2]">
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
              src="https://plus.unsplash.com/premium_photo-1661825536186-19606cd9a0f1?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="Design Irrigation agricultural and landscape engineering"
              fill
              preload
              unoptimized
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Clean 3-Column "Contact us" Directory Grid */}
        <div className="border-b border-[#CBE3F2] bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
              Contact us
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <h3 className="font-heading text-lg font-medium text-[#0F172A]">
                  Sales inquiries
                </h3>
                <a
                  href={`mailto:${contact.salesEmail}`}
                  className="mt-2 inline-block text-xs font-medium text-[#0F172A] underline underline-offset-4 hover:text-[#0076B6] transition-colors sm:text-sm"
                >
                  {contact.salesEmail}
                </a>
              </div>

              <div>
                <h3 className="font-heading text-lg font-medium text-[#0F172A]">
                  Customer support
                </h3>
                <a
                  href={`mailto:${contact.supportEmail}`}
                  className="mt-2 inline-block text-xs font-medium text-[#0F172A] underline underline-offset-4 hover:text-[#0076B6] transition-colors sm:text-sm"
                >
                  {contact.supportEmail}
                </a>
              </div>

              <div>
                <h3 className="font-heading text-lg font-medium text-[#0F172A]">
                  Direct phone lines
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-x-2 text-xs font-medium text-[#0F172A] sm:text-sm">
                  <a
                    href="tel:+919688766107"
                    className="underline underline-offset-4 hover:text-[#0076B6]"
                  >
                    +91 96887 66107
                  </a>
                  <span>/</span>
                  <a
                    href="tel:+918870574907"
                    className="underline underline-offset-4 hover:text-[#0076B6]"
                  >
                    +91 88705 74907
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-heading text-lg font-medium text-[#0F172A]">
                  Head Office — Erode
                </h3>
                <a
                  href={contact.headOffice.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xs font-medium text-[#0F172A] underline underline-offset-4 hover:text-[#0076B6] transition-colors sm:text-sm"
                >
                  {contact.headOffice.address}
                </a>
              </div>

              <div>
                <h3 className="font-heading text-lg font-medium text-[#0F172A]">
                  Branch Office — Coimbatore
                </h3>
                <a
                  href={contact.branchOffice.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xs font-medium text-[#0F172A] underline underline-offset-4 hover:text-[#0076B6] transition-colors sm:text-sm"
                >
                  {contact.branchOffice.address}
                </a>
              </div>

              <div>
                <h3 className="font-heading text-lg font-medium text-[#0F172A]">
                  Business hours &amp; WhatsApp
                </h3>
                <p className="mt-2 text-xs text-[#0F172A] sm:text-sm">
                  {contact.businessHours} &bull;{" "}
                  <a
                    href={getWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0F172A] underline underline-offset-4 hover:text-[#0076B6]"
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
            <div className="rounded-2xl border border-[#CBE3F2] bg-white p-8 text-sm text-[#0F172A]">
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
                  <div className="overflow-hidden border border-[#CBE3F2] bg-white">
                    <div className="bg-[#26619C] px-6 py-5 text-white">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#CBE3F2]">
                        Head Office
                      </p>
                      <h3 className="mt-1 font-heading text-2xl font-semibold text-white">
                        Erode — Tamil Nadu
                      </h3>
                    </div>
                    <div className="px-6 py-5">
                      <p className="text-sm leading-relaxed text-[#0F172A]">
                        {contact.headOffice.address}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-5 text-xs font-medium text-[#0F172A]">
                        <a
                          href={contact.headOffice.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-4 hover:text-[#0076B6]"
                        >
                          Open in Google Maps
                        </a>
                        <a
                          href="tel:+919688766107"
                          className="underline underline-offset-4 hover:text-[#0076B6]"
                        >
                          Call +91 96887 66107
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Branch Office — Coimbatore */}
                  <div className="overflow-hidden border border-[#CBE3F2] bg-white">
                    <div className="bg-[#0076B6] px-6 py-5 text-white">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#CBE3F2]">
                        Branch Office
                      </p>
                      <h3 className="mt-1 font-heading text-2xl font-semibold text-white">
                        Coimbatore — Tamil Nadu
                      </h3>
                    </div>
                    <div className="px-6 py-5">
                      <p className="text-sm leading-relaxed text-[#0F172A]">
                        {contact.branchOffice.address}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-5 text-xs font-medium text-[#0F172A]">
                        <a
                          href={contact.branchOffice.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-4 hover:text-[#0076B6]"
                        >
                          Open in Google Maps
                        </a>
                        <a
                          href="tel:+918870574907"
                          className="underline underline-offset-4 hover:text-[#0076B6]"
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
