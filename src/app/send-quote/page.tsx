import type { Metadata } from "next";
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
    <div className="bg-[#F2F7FA]">
      {/* Clean 3-Column Quote Directory Grid */}
      <section className="bg-white">
        <div className="border-b border-[#CBE3F2] bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
              Direct sales &amp; quote desks
            </h1>

            <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <h3 className="font-heading text-lg font-medium text-[#0F172A]">
                  Sales &amp; BOQ desk
                </h3>
                <a
                  href={`mailto:${contact.salesEmail}`}
                  className="mt-2 inline-block text-xs font-medium text-[#0F172A] underline underline-offset-4 transition-colors hover:text-[#0076B6] sm:text-sm"
                >
                  {contact.salesEmail}
                </a>
              </div>

              <div>
                <h3 className="font-heading text-lg font-medium text-[#0F172A]">
                  Engineering support
                </h3>
                <a
                  href={`mailto:${contact.supportEmail}`}
                  className="mt-2 inline-block text-xs font-medium text-[#0F172A] underline underline-offset-4 transition-colors hover:text-[#0076B6] sm:text-sm"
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
                  className="mt-2 inline-block text-xs font-medium text-[#0F172A] underline underline-offset-4 transition-colors hover:text-[#0076B6] sm:text-sm"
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
                  className="mt-2 inline-block text-xs font-medium text-[#0F172A] underline underline-offset-4 transition-colors hover:text-[#0076B6] sm:text-sm"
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
                    href={getWhatsAppHref(
                      "Hello Design Irrigation team, I would like a product quote."
                    )}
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

      {/* Unified Send Quote Form & Bottom Embedded Office Cards + Map Workspace */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <SendQuoteForm
          bottomSlot={
            <div className="space-y-8">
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
      </section>
    </div>
  );
}
