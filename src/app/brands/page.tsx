import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Droplets, Sparkles } from "lucide-react";
import { BrandsSection } from "@/components/home/BrandsSection";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "Brands We Deal With",
  description:
    "Explore Design Irrigation's trusted technology partner brands including Rain Bird smart irrigation systems and PEM Fountains, Canada.",
};

const partnerHighlights = [
  {
    name: "Rain Bird",
    category: "Smart Irrigation Systems",
    summary:
      "Precision turf rotors, multi-stream rotary nozzles, electric solenoid valves, weather-adaptive controllers, and field sensors engineered for commercial landscapes and agriculture.",
    highlights: [
      "Matched-precipitation sprinklers & subsurface drip systems",
      "Weather & soil-moisture smart control automation",
      "Proven durability across South India campuses & estates",
    ],
    ctaLabel: "Explore Smart Systems",
    ctaHref: "/solutions#smart-irrigation-systems",
    icon: Droplets,
  },
  {
    name: "PEM Fountains Canada",
    category: "Architectural Fountains & Water Features",
    summary:
      "Specialized fountain nozzles, underwater illumination, and electro-mechanical water feature engineering integrated into civic plazas, hotels, and corporate grounds.",
    highlights: [
      "Precision architectural fountain hardware & nozzle assemblies",
      "Integrated outdoor water feature lighting & hydraulics",
      "Engineered alongside custom landscape irrigation networks",
    ],
    ctaLabel: "Explore Landscape Solutions",
    ctaHref: "/divisions/landscape-lighting",
    icon: Sparkles,
  },
];

export default function BrandsPage() {
  return (
    <div className="bg-[#E8F5F1] text-[#123C46]">
      {/* Top 50/50 Primary Petrol Teal & Photo Split Hero */}
      <section className="border-b border-[#8BCBC1] bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col justify-center bg-[#123C46] px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="mx-auto w-full max-w-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8BCBC1]">
                Technology Partners
              </p>
              <h1 className="mt-4 font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.3rem]">
                Brands We Deal With
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
                Design Irrigation partners with trusted global manufacturers to
                deliver economy, simplicity, flexibility, and long-term
                dependability across South India projects.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-white">
                <span className="rounded-full bg-[#176B70] px-3.5 py-1.5">
                  Rain Bird Smart Irrigation
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[#8BCBC1]">
                  PEM Fountains Canada
                </span>
              </div>
            </div>
          </div>

          <div className="relative min-h-[260px] sm:min-h-[340px] lg:min-h-[400px]">
            <Image
              src="/images/smart-irrigation.jpg"
              alt="Trusted smart irrigation and water feature technology partners"
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Partner Logos Showcase moved from Home Page */}
      <div className="border-b border-[#8BCBC1] bg-white">
        <BrandsSection />
      </div>

      {/* Partner Overview Cards */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center pb-10">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#123C46]">
              <span className="h-[2px] w-7 bg-[#269A91]" />
              <span>Authorized Systems &amp; Components</span>
              <span className="h-[2px] w-7 bg-[#269A91]" />
            </div>
            <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#123C46] sm:text-3xl">
              Engineered Hardware From Global Leaders
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {partnerHighlights.map((partner) => {
              const Icon = partner.icon;
              return (
                <div
                  key={partner.name}
                  className="flex flex-col justify-between rounded-2xl border border-[#8BCBC1] border-t-4 border-t-[#269A91] bg-white p-8 shadow-[0_12px_32px_rgba(18,60,70,0.06)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-[#E8F5F1] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#176B70]">
                        {partner.category}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#123C46] text-[#8BCBC1]">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-2xl font-extrabold text-[#123C46]">
                      {partner.name}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#3E626A]">
                      {partner.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#8BCBC1]/60 pt-5">
                      {partner.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#123C46]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#269A91]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href={partner.ctaHref}
                      className="inline-flex items-center gap-2 rounded-md bg-[#176B70] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#123C46]"
                    >
                      <span>{partner.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={`/contact?subject=${encodeURIComponent(
                        `Brand Enquiry: ${partner.name}`
                      )}`}
                      className="inline-flex items-center rounded-md border border-[#8BCBC1] bg-[#E8F5F1] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#123C46] transition-colors hover:border-[#123C46] hover:bg-[#123C46] hover:text-white"
                    >
                      Request Quote
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
