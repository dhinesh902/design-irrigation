import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactMapCard } from "@/components/contact/ContactMapCard";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Where to Buy",
  description:
    "Connect with Design Irrigation offices in Erode and Coimbatore or reach our irrigation, commercial, and agricultural sales engineering teams.",
};

const salesCards = [
  {
    title: "Irrigation Professionals",
    image: "/images/about-engineering.jpg",
    imageAlt: "Design Irrigation engineering and installation team",
    ctaLabel: "Contact a Sales Manager",
    href: "/contact?subject=Irrigation%20Supply%20%26%20Trade%20Enquiry",
  },
  {
    title: "Commercial & Campus Support",
    image: "/images/solutions/landscape.jpg",
    imageAlt: "Commercial campus and landscape irrigation project",
    ctaLabel: "Contact Sales Support",
    href: "/contact?subject=Commercial%20%26%20Campus%20Project%20Support",
  },
  {
    title: "Golf & Agricultural Projects",
    image: "/images/industries/golf.jpg",
    imageAlt: "Golf and agricultural irrigation specialist",
    ctaLabel: "Contact Specialist Team",
    href: "/contact?subject=Golf%20%26%20Agricultural%20Irrigation%20Enquiry",
  },
];

export default function WhereToBuyPage() {
  const { headOffice, branchOffice } = siteConfig.contact;

  return (
    <div className="bg-white text-[#0F172A]">
      {/* Section 1: Clean Uppercase Intro matching Reference Image */}
      <section className="bg-white pb-10 pt-12 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-[#CBE3F2] pb-4">
            <h1 className="font-heading text-2xl font-light uppercase tracking-wide text-[#0F172A] sm:text-3xl">
              Where <strong className="font-bold">to Buy</strong>
            </h1>
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#0F172A] sm:text-base">
            Design Irrigation products and complete turnkey systems are supplied
            directly through our Erode Head Office and Coimbatore Branch Office
            and commissioned by qualified irrigation teams across South India.
          </p>
        </div>
      </section>

      {/* Section 2: Light Neutral Band — Distributor / Office Look-Up + Circular Map */}
      <section className="border-y border-[#CBE3F2] bg-[#F2F7FA] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
            {/* Left Copy & CTA */}
            <div className="md:col-span-7">
              <p className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-[#0076B6]">
                Professionals &amp; Site Owners
              </p>
              <h2 className="mt-1.5 font-heading text-xl font-light uppercase tracking-wide text-[#0F172A] sm:text-2xl">
                Regional Supply{" "}
                <strong className="font-bold text-[#0F172A]">
                  &amp; Branch Look-Up
                </strong>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#0F172A]">
                Design Irrigation is dedicated to connecting farmers, landscape
                architects, facility managers, and contractors with knowledgeable
                irrigation specialists for genuine components and hydraulic
                design support.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#0F172A]">
                Locate our closest South India office below.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#office-locations"
                  className="inline-flex items-center justify-center rounded-sm bg-[#26619C] px-7 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-xs transition-colors hover:bg-[#0076B6]"
                >
                  Find a Location
                </a>
                <Link
                  href="/send-quote"
                  className="inline-flex items-center justify-center rounded-sm border border-[#26619C] bg-white px-7 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#0F172A] shadow-xs transition-colors hover:bg-[#0076B6] hover:border-[#0076B6] hover:text-white"
                >
                  Send Quote
                </Link>
              </div>
            </div>

            {/* Right Circular Illustrated Map Graphic matching Reference */}
            <div className="flex justify-center md:col-span-5 md:justify-end">
              <a
                href="#office-locations"
                aria-label="View Design Irrigation office locations"
                className="group relative block h-56 w-56 overflow-hidden rounded-full border-4 border-white bg-[#F2F7FA] shadow-[0_14px_34px_rgba(38,97,156,0.12)] transition-transform duration-300 hover:scale-[1.03] sm:h-64 sm:w-64"
              >
                <svg
                  viewBox="0 0 260 260"
                  fill="none"
                  aria-hidden="true"
                  className="h-full w-full"
                >
                  <rect width="260" height="260" fill="#F2F7FA" />
                  <rect x="20" y="25" width="70" height="50" rx="6" fill="#CBE3F2" />
                  <rect x="115" y="18" width="110" height="45" rx="6" fill="#CBE3F2" />
                  <rect x="18" y="110" width="85" height="62" rx="6" fill="#CBE3F2" />
                  <rect x="125" y="125" width="105" height="75" rx="6" fill="#CBE3F2" />
                  <rect x="45" y="195" width="95" height="45" rx="6" fill="#CBE3F2" />

                  <path
                    d="M-10,72 C55,62 95,95 155,70 C195,54 235,60 275,78"
                    stroke="#0076B6"
                    strokeOpacity="0.25"
                    strokeWidth="22"
                    strokeLinecap="round"
                  />

                  <path
                    d="M0,125 L260,125 M92,0 L92,260 M176,0 L176,260 M15,205 L250,185"
                    stroke="#CBE3F2"
                    strokeWidth="7"
                  />
                  <path
                    d="M35,0 L35,260 M0,168 L260,168"
                    stroke="#FFFFFF"
                    strokeWidth="5"
                  />

                  {[
                    { x: 118, y: 65 },
                    { x: 192, y: 82 },
                    { x: 64, y: 122 },
                    { x: 146, y: 162 },
                    { x: 195, y: 196 },
                  ].map((pin, idx) => (
                    <g key={idx} transform={`translate(${pin.x}, ${pin.y})`}>
                      <ellipse
                        cx="0"
                        cy="2"
                        rx="6"
                        ry="2.5"
                        fill="#26619C"
                        fillOpacity="0.22"
                      />
                      <path
                        d="M0,-24 C-7,-24 -12,-18.8 -12,-12 C-12,-4 0,1 0,1 C0,1 12,-4 12,-12 C12,-18.8 7,-24 0,-24 Z"
                        fill="#26619C"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <circle cx="0" cy="-12.5" r="3.8" fill="#0076B6" />
                    </g>
                  ))}
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: CONTACT SALES — 3 Columns with Circular Photos & Outlined Buttons */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-[#CBE3F2] pb-4">
            <h2 className="font-heading text-2xl font-light uppercase tracking-wide text-[#0F172A] sm:text-3xl">
              Contact <strong className="font-bold">Sales</strong>
            </h2>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#0F172A]">
            Design Irrigation&apos;s engineers and field managers support
            agricultural, commercial, municipal, and golf irrigation projects.
            Choose the enquiry track that matches your project below.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {salesCards.map((card) => (
              <div
                key={card.title}
                className="flex flex-col items-center justify-between bg-[#F2F7FA] px-6 py-9 text-center transition-shadow duration-200 hover:shadow-md"
              >
                <h3 className="min-h-[3.25rem] font-heading text-base font-bold uppercase leading-snug tracking-wide text-[#0F172A] sm:text-lg">
                  {card.title}
                </h3>

                <div className="relative my-7 h-44 w-44 overflow-hidden rounded-full border-4 border-white shadow-sm">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="176px"
                    className="object-cover object-center"
                  />
                </div>

                <Link
                  href={card.href}
                  className="inline-flex w-full max-w-[230px] items-center justify-center rounded-sm border border-[#26619C] bg-white px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0F172A] transition-colors hover:bg-[#26619C] hover:text-white"
                >
                  {card.ctaLabel}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: South India Office Locations (Matching Contact Us Head & Branch Office UI Look) */}
      <section
        id="office-locations"
        className="border-t border-[#CBE3F2] bg-[#F2F7FA] py-16"
      >
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="border-b border-[#CBE3F2] pb-4">
            <h2 className="font-heading text-2xl font-light uppercase tracking-wide text-[#0F172A] sm:text-3xl">
              South India <strong className="font-bold">Office Locations</strong>
            </h2>
          </div>

          {/* Head Office & Branch Office Cards styled with Olive Green Palette */}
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
                  {headOffice.address}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-5 text-xs font-medium text-[#0F172A]">
                  <a
                    href={headOffice.externalUrl}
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
                  {branchOffice.address}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-5 text-xs font-medium text-[#0F172A]">
                  <a
                    href={branchOffice.externalUrl}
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
      </section>
    </div>
  );
}
