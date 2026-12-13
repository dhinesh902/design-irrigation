import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ChevronRight,
  ArrowRight,
  Leaf,
  Building2,
  ExternalLink,
} from "lucide-react";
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
    <div className="bg-[#F5F8F5]">
      {/* Stylish Split White-to-Sprinkler Contact Hero */}
      <section className="relative overflow-hidden bg-white border-b border-[#E2EBE2]">
        <div className="relative min-h-[340px] lg:min-h-[380px]">
          <div className="relative h-56 w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[55%]">
            <img
              src="https://content.jdmagicbox.com/comp/def_content/drip-irrigation-system-dealers/3-drip-irrigation-system-dealers-3-dcqsn.jpg"
              alt="Design Irrigation agricultural sprinkler system"
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover object-center w-full h-full"
            />
            <svg
              viewBox="0 0 180 420"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1 z-10 hidden h-full w-40 lg:block"
            >
              <path
                d="M0,0 L145,0 C85,130 45,260 95,420 L0,420 Z"
                fill="#FFFFFF"
              />
              <path
                d="M145,0 C85,130 45,260 95,420"
                fill="none"
                stroke="url(#contactHeroGrad)"
                strokeWidth="14"
                strokeOpacity="0.45"
              />
              <defs>
                <linearGradient
                  id="contactHeroGrad"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#168AAD" />
                  <stop offset="60%" stopColor="#22A447" />
                  <stop offset="100%" stopColor="#86EFAC" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="relative z-20 mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#1B7F37]">
                <span className="h-[2px] w-7 bg-[#22A447]" />
                <span>Get in Touch</span>
              </div>

              <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl leading-[1.08]">
                Connect With{" "}
                <span className="text-[#1B7F37]">Design Irrigation</span>
              </h1>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#4B5563]">
                Reach out to our Erode Head Office or Coimbatore Branch Office
                for drip irrigation materials, system design, turnkey
                execution, and technical support.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#contact-form"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#14532D] py-2.5 pl-6 pr-3 text-sm font-semibold text-white shadow-md hover:bg-[#1B7F37] transition-colors"
                >
                  <span>Send an Enquiry</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#14532D]">
                    <ChevronRight className="h-4 w-4" />
                  </span>
                </a>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4E2D6] bg-white px-5 py-2.5 text-sm font-semibold text-[#14532D] hover:border-[#22A447] hover:bg-[#F5F8F5] transition-colors"
                >
                  WhatsApp Support
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping 4-Column Quick Contact Summary Strip */}
      <section className="relative z-30 mx-auto max-w-7xl px-4 sm:px-6 lg:-mt-10 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="group rounded-2xl border border-[#DCE7DD] bg-white p-5 shadow-[0_10px_30px_rgba(20,83,45,0.06)] transition-all hover:-translate-y-0.5 hover:border-[#22A447]/60">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0F9F2] text-[#14532D] group-hover:bg-[#14532D] group-hover:text-white transition-colors">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#168AAD]">
                  Direct Lines
                </p>
                <div className="mt-0.5 space-y-0.5 text-sm font-bold text-[#111827]">
                  <a
                    href="tel:+919688766107"
                    className="block hover:text-[#22A447]"
                  >
                    +91 96887 66107
                  </a>
                  <a
                    href="tel:+918870574907"
                    className="block hover:text-[#22A447]"
                  >
                    +91 88705 74907
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="group rounded-2xl border border-[#DCE7DD] bg-white p-5 shadow-[0_10px_30px_rgba(20,83,45,0.06)] transition-all hover:-translate-y-0.5 hover:border-[#22A447]/60">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0F9F2] text-[#14532D] group-hover:bg-[#14532D] group-hover:text-white transition-colors">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#168AAD]">
                  Email Desk
                </p>
                <div className="mt-0.5 space-y-0.5 text-xs font-semibold text-[#111827]">
                  <a
                    href={`mailto:${contact.email}`}
                    className="block truncate hover:text-[#22A447]"
                  >
                    {contact.email}
                  </a>
                  <a
                    href={`mailto:${contact.secondaryEmail}`}
                    className="block truncate hover:text-[#22A447]"
                  >
                    {contact.secondaryEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="group rounded-2xl border border-[#DCE7DD] bg-white p-5 shadow-[0_10px_30px_rgba(20,83,45,0.06)] transition-all hover:-translate-y-0.5 hover:border-[#22A447]/60">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0F9F2] text-[#14532D] group-hover:bg-[#14532D] group-hover:text-white transition-colors">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#168AAD]">
                  Tamil Nadu Offices
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#111827]">
                  Erode (Head Office)
                </p>
                <p className="text-xs font-semibold text-[#111827]">
                  Coimbatore (Branch Office)
                </p>
              </div>
            </div>
          </div>

          <div className="group rounded-2xl border border-[#DCE7DD] bg-white p-5 shadow-[0_10px_30px_rgba(20,83,45,0.06)] transition-all hover:-translate-y-0.5 hover:border-[#22A447]/60">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0F9F2] text-[#14532D] group-hover:bg-[#14532D] group-hover:text-white transition-colors">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#168AAD]">
                  Business Hours
                </p>
                <p className="mt-0.5 text-sm font-bold text-[#111827]">
                  Mon – Sat
                </p>
                <p className="text-xs font-medium text-[#4B5563]">
                  9:00 AM – 6:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Executive Contact & Offices Workspace */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Direct Enquiry Form */}
          <div className="lg:col-span-6">
            <Suspense
              fallback={
                <div className="rounded-3xl border border-[#DCE7DD] bg-white p-8 text-sm text-[#4B5563]">
                  Loading contact form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>

          {/* Right: Dedicated Office Cards + Interactive Map View */}
          <div className="lg:col-span-6 space-y-6">
            {/* Dual Office Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Head Office — Erode */}
              <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE7DD] bg-white p-5 shadow-[0_10px_30px_rgba(20,83,45,0.05)]">
                <div className="absolute inset-x-0 top-0 h-1 bg-[#14532D]" />
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0F9F2] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#14532D]">
                      <Building2 className="h-3 w-3 text-[#22A447]" />
                      Head Office
                    </span>
                    <span className="text-xs font-bold text-[#14532D]">
                      Erode
                    </span>
                  </div>
                  <h2 className="mt-3 font-heading text-base font-bold text-[#111827]">
                    Design Irrigation — Erode
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                    {contact.headOffice.address}
                  </p>
                </div>

                <a
                  href={contact.headOffice.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B7F37] hover:text-[#14532D]"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              {/* Branch Office — Coimbatore */}
              <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE7DD] bg-white p-5 shadow-[0_10px_30px_rgba(20,83,45,0.05)]">
                <div className="absolute inset-x-0 top-0 h-1 bg-[#168AAD]" />
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0F8FA] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#168AAD]">
                      <MapPin className="h-3 w-3" />
                      Branch Office
                    </span>
                    <span className="text-xs font-bold text-[#168AAD]">
                      Coimbatore
                    </span>
                  </div>
                  <h2 className="mt-3 font-heading text-base font-bold text-[#111827]">
                    Design Irrigation — Coimbatore
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                    {contact.branchOffice.address}
                  </p>
                </div>

                <a
                  href={contact.branchOffice.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#168AAD] hover:text-[#14532D]"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Interactive Google Map View */}
            <ContactMapCard />
          </div>
        </div>
      </section>

      {/* Bottom Executive CTA Strip */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#14532D] text-white shadow-xl">
          <Image
            src="/images/cta-landscape.jpg"
            alt="Lush irrigated green landscape"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-right opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E3820] via-[#14532D]/95 to-[#168AAD]/50" />

          <div className="relative flex flex-col items-start justify-between gap-6 px-6 py-8 sm:flex-row sm:items-center sm:px-10">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#4ADE80]">
                <Leaf className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-heading text-xl font-extrabold text-white sm:text-2xl">
                  Together for a Greener Tomorrow
                </h2>
                <p className="mt-1 text-xs text-emerald-100/90 sm:text-sm">
                  Let&rsquo;s build a more sustainable and water-efficient
                  future across South India.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#14532D] shadow-md hover:bg-[#F5F8F5] transition-colors"
              >
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4 text-[#22A447]" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white hover:text-[#14532D] transition-colors"
              >
                <span>View Projects</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
