import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  Eye,
  HeartHandshake,
  Droplets,
  ShieldCheck,
  Sprout,
  Cpu,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/home/CtaBanner";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Design Irrigation, our mission, vision, engineering values, and commitment to sustainable agricultural and landscape water management.",
};

const values = [
  {
    icon: Droplets,
    title: "Water Stewardship",
    description:
      "We prioritize measurable water conservation in every hydraulic layout, emitter selection, and smart scheduling deployment.",
  },
  {
    icon: ShieldCheck,
    title: "Engineering Integrity",
    description:
      "We specify rugged, field-tested components sized accurately for site pressures, soil conditions, and water quality.",
  },
  {
    icon: Cpu,
    title: "Practical Innovation",
    description:
      "We adopt smart controllers, telemetry, and filtration automation that simplify daily operation for growers and facility teams.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Partnership",
    description:
      "From initial project consultation to commissioning guidance, we support contractors, agronomists, and property owners.",
  },
];

const sustainabilityPillars = [
  "Promoting pressure-compensating drip irrigation to target the root zone and reduce surface evaporation.",
  "Pairing smart weather-adaptive controllers with rain and soil moisture sensors to prevent redundant watering cycles.",
  "Engineering multi-stage filtration and pressure regulation to extend component service life and reduce replacements.",
  "Designing modular pump and valve networks adaptable to rainwater harvesting and reclaimed irrigation water.",
];

export default function AboutPage() {
  const { companyProfile } = siteConfig;

  return (
    <>
      <PageHero
        eyebrow="About Design Irrigation"
        title="Precision Irrigation Engineered for a Water-Smart World"
        description="Delivering integrated sprinklers, drip systems, smart controllers, filtration, and pumping solutions for agriculture and landscapes."
        image="/images/about-engineering.jpg"
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* About & Our Story */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="Our Story"
              title="Purpose-Built Around Efficient Water Delivery"
            />
            <p className="text-base leading-relaxed text-[#4B5563]">
              Design Irrigation was established to bridge modern hydraulic
              engineering with practical field reliability. Across agricultural
              farms, commercial developments, sports grounds, and private
              gardens, freshwater resources demand smarter distribution from the
              pump intake all the way to the plant root zone.
            </p>
            <p className="text-base leading-relaxed text-[#4B5563]">
              Rather than treating sprinklers, drip lines, valves, filters, and
              controllers as disconnected parts, we curate and supply cohesive
              system families built to work together seamlessly under real-world
              field pressures and water conditions.
            </p>

            {/* Configurable company background indicators (only rendered when configured) */}
            {(companyProfile.foundedYear ||
              companyProfile.certifications.length > 0) && (
              <div className="rounded-xl border border-[#E2EBE2] bg-[#F5F8F5] p-5 space-y-2">
                {companyProfile.foundedYear && (
                  <p className="text-sm font-semibold text-[#14532D]">
                    Established: {companyProfile.foundedYear}
                  </p>
                )}
                {companyProfile.certifications.length > 0 && (
                  <p className="text-sm text-[#4B5563]">
                    Standards & Certifications:{" "}
                    {companyProfile.certifications.join(", ")}
                  </p>
                )}
              </div>
            )}

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0F3F22] transition-colors"
              >
                Explore Our Solutions
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D1DFD3] px-5 py-3 text-sm font-semibold text-[#14532D] hover:border-[#14532D] transition-colors"
              >
                Speak With Our Team
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-80 sm:h-[440px] w-full overflow-hidden rounded-2xl border border-[#E2EBE2] shadow-md">
              <Image
                src="/images/cta-landscape.jpg"
                alt="Sustainable landscape and agricultural irrigation engineering"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#F5F8F5] py-20 border-y border-[#E2EBE2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-[#E2EBE2] bg-white p-8 sm:p-10 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#14532D] text-white">
                <Compass className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-heading text-2xl font-bold text-[#14532D]">
                Our Mission
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
                To deliver reliable, precision-engineered irrigation products
                and intelligent water management solutions that empower farmers,
                landscape professionals, and property stewards to grow healthier
                crops and greener spaces using fewer resources.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2EBE2] bg-white p-8 sm:p-10 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#168AAD] text-white">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-heading text-2xl font-bold text-[#14532D]">
                Our Vision
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
                To set a trusted standard in modern irrigation engineering—where
                automated sensing, efficient hydraulics, and durable field
                equipment make sustainable water stewardship accessible across
                every agricultural and landscape sector.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Values"
            title="Principles That Guide Every System We Support"
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-xl border border-[#E2EBE2] bg-[#F5F8F5]/50 p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#22A447] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#14532D]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Commitment to Sustainability */}
      <section className="bg-[#14532D] py-20 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#4ADE80]">
              <Sprout className="h-4 w-4" />
              Our Commitment to Sustainability
            </div>
            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Conserving Water Through Smarter Hydraulics
            </h2>
            <p className="mt-4 text-base leading-relaxed text-emerald-50/85">
              Sustainable irrigation starts with eliminating systemic waste—from
              leaky fittings and uncalibrated sprinklers to fixed timers running
              during rainfall. Our system approach targets efficiency across
              every stage of water delivery.
            </p>
            <ul className="mt-6 space-y-3.5">
              {sustainabilityPillars.map((pillar) => (
                <li key={pillar} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4ADE80]" />
                  <span className="text-emerald-50/90 leading-relaxed">
                    {pillar}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-80 sm:h-[400px] w-full overflow-hidden rounded-2xl border border-white/15 shadow-xl">
              <Image
                src="/images/smart-irrigation.jpg"
                alt="Water-efficient automated irrigation technology"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
