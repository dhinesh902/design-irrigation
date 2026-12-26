import type { Metadata } from "next";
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
    <div className="bg-[#F2F7FA] text-[#0F172A]">
      {/* Partner Logos Showcase */}
      <div className="border-b border-[#CBE3F2] bg-white">
        <BrandsSection />
      </div>

      {/* Partner Overview Cards */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center pb-10">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F172A]">
              <span className="h-[2px] w-7 bg-[#0076B6]" />
              <span>Authorized Systems &amp; Components</span>
              <span className="h-[2px] w-7 bg-[#0076B6]" />
            </div>
            <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
              Engineered Hardware From Global Leaders
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {partnerHighlights.map((partner) => {
              const Icon = partner.icon;
              return (
                <div
                  key={partner.name}
                  className="flex flex-col justify-between rounded-2xl border border-[#CBE3F2] border-t-4 border-t-[#0076B6] bg-white p-8 shadow-[0_12px_32px_rgba(38,97,156,0.06)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-[#F2F7FA] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0076B6]">
                        {partner.category}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#26619C] text-[#CBE3F2]">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-2xl font-extrabold text-[#0F172A]">
                      {partner.name}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#0F172A]">
                      {partner.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#CBE3F2]/60 pt-5">
                      {partner.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#0F172A]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0076B6]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href={partner.ctaHref}
                      className="inline-flex items-center gap-2 rounded-md bg-[#0076B6] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#26619C]"
                    >
                      <span>{partner.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={`/contact?subject=${encodeURIComponent(
                        `Brand Enquiry: ${partner.name}`
                      )}`}
                      className="inline-flex items-center rounded-md border border-[#CBE3F2] bg-[#F2F7FA] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F172A] transition-colors hover:border-[#26619C] hover:bg-[#26619C] hover:text-white"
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
