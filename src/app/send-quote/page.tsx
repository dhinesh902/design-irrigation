import type { Metadata } from "next";
import Image from "next/image";
import { SendQuoteForm } from "@/components/contact/SendQuoteForm";
import { ContactMapCard } from "@/components/contact/ContactMapCard";
import { getWhatsAppHref, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Send Quote",
  description:
    "Request a tailored irrigation Bill of Quantities (BOQ), material supply estimate, or turnkey installation quote from Design Irrigation.",
};

export default function SendQuotePage() {
  const { contact } = siteConfig;

  return (
    <div className="bg-[#E8F5F1]">
      {/* Top 50/50 Primary & Photo Split Hero matching Contact Us Page UI */}
      <section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Deep Primary Editorial Panel */}
          <div className="flex flex-col justify-center bg-[#123C46] px-6 py-16 text-white sm:px-12 sm:py-20 lg:px-16 lg:py-24">
            <div className="mx-auto w-full max-w-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8BCBC1]">
                Quote &amp; BOQ Request
              </p>
              <h1 className="mt-4 font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                Request a Custom Quote
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
                Submit your site dimensions, crop or landscape application, and
                required irrigation equipment for a detailed quotation from our
                engineering team.
              </p>
            </div>
          </div>

          {/* Right Full-Bleed Irrigation Photo */}
          <div className="relative min-h-[260px] sm:min-h-[340px] lg:min-h-[420px]">
            <Image
              src="/images/hero-irrigation.jpg"
              alt="Design Irrigation agricultural and landscape project quoting"
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Clean 3-Column Quote Directory Grid matching Contact Us */}
        <div className="border-b border-[#8BCBC1] bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#123C46] sm:text-4xl">
              Direct sales &amp; quote desks
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <h3 className="font-heading text-lg font-medium text-[#123C46]">
                  Sales &amp; BOQ desk
                </h3>
                <a
                  href={`mailto:${contact.salesEmail}`}
                  className="mt-2 inline-block text-xs font-medium text-[#123C46] underline underline-offset-4 transition-colors hover:text-[#176B70] sm:text-sm"
                >
                  {contact.salesEmail}
                </a>
              </div>

              <div>
                <h3 className="font-heading text-lg font-medium text-[#123C46]">
                  Engineering support
                </h3>
                <a
                  href={`mailto:${contact.supportEmail}`}
                  className="mt-2 inline-block text-xs font-medium text-[#123C46] underline underline-offset-4 transition-colors hover:text-[#176B70] sm:text-sm"
                >
                  {contact.supportEmail}
                </a>
              </div>

              <div>
                <h3 className="font-heading text-lg font-medium text-[#123C46]">
                  Direct phone lines
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-x-2 text-xs font-medium text-[#123C46] sm:text-sm">
                  <a
                    href="tel:+919688766107"
                    className="underline underline-offset-4 hover:text-[#176B70]"
                  >
                    +91 96887 66107
                  </a>
                  <span>/</span>
                  <a
                    href="tel:+918870574907"
                    className="underline underline-offset-4 hover:text-[#176B70]"
                  >
                    +91 88705 74907
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-heading text-lg font-medium text-[#123C46]">
                  Head Office — Erode
                </h3>
                <a
                  href={contact.headOffice.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xs font-medium text-[#123C46] underline underline-offset-4 transition-colors hover:text-[#176B70] sm:text-sm"
                >
                  {contact.headOffice.address}
                </a>
              </div>

              <div>
                <h3 className="font-heading text-lg font-medium text-[#123C46]">
                  Branch Office — Coimbatore
                </h3>
                <a
                  href={contact.branchOffice.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xs font-medium text-[#123C46] underline underline-offset-4 transition-colors hover:text-[#176B70] sm:text-sm"
                >
                  {contact.branchOffice.address}
                </a>
              </div>

              <div>
                <h3 className="font-heading text-lg font-medium text-[#123C46]">
                  Business hours &amp; WhatsApp
                </h3>
                <p className="mt-2 text-xs text-[#3E626A] sm:text-sm">
                  {contact.businessHours} &bull;{" "}
                  <a
                    href={getWhatsAppHref(
                      "Hello Design Irrigation team, I would like a product quote."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#123C46] underline underline-offset-4 hover:text-[#176B70]"
                  >
                    WhatsApp Support
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Send Quote Form & Bottom Embedded Office Cards + Map Workspace */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <SendQuoteForm
          bottomSlot={
            <div className="space-y-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Head Office — Erode */}
                <div className="overflow-hidden border border-[#8BCBC1] bg-white">
                  <div className="bg-[#123C46] px-6 py-5 text-white">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8BCBC1]">
                      Head Office
                    </p>
                    <h3 className="mt-1 font-heading text-2xl font-semibold text-white">
                      Erode — Tamil Nadu
                    </h3>
                  </div>
                  <div className="px-6 py-5">
                    <p className="text-sm leading-relaxed text-[#123C46]">
                      {contact.headOffice.address}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-5 text-xs font-medium text-[#123C46]">
                      <a
                        href={contact.headOffice.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-[#176B70]"
                      >
                        Open in Google Maps
                      </a>
                      <a
                        href="tel:+919688766107"
                        className="underline underline-offset-4 hover:text-[#176B70]"
                      >
                        Call +91 96887 66107
                      </a>
                    </div>
                  </div>
                </div>

                {/* Branch Office — Coimbatore */}
                <div className="overflow-hidden border border-[#8BCBC1] bg-white">
                  <div className="bg-[#176B70] px-6 py-5 text-white">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8BCBC1]">
                      Branch Office
                    </p>
                    <h3 className="mt-1 font-heading text-2xl font-semibold text-white">
                      Coimbatore — Tamil Nadu
                    </h3>
                  </div>
                  <div className="px-6 py-5">
                    <p className="text-sm leading-relaxed text-[#123C46]">
                      {contact.branchOffice.address}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-5 text-xs font-medium text-[#123C46]">
                      <a
                        href={contact.branchOffice.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-[#176B70]"
                      >
                        Open in Google Maps
                      </a>
                      <a
                        href="tel:+918870574907"
                        className="underline underline-offset-4 hover:text-[#176B70]"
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
      </section>
    </div>
  );
}
