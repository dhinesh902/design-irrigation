import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/data/industries";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function IndustriesSection() {
  return (
    <section className="bg-[#F5F8F5] py-20 lg:py-24 border-y border-[#E2EBE2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Purpose-Built Systems Across Every Landscape & Crop Sector"
            description="Select an industry below to explore tailored irrigation configurations, recommended hardware, and sector-specific best practices."
          />
          <Link
            href="/industries"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#14532D] hover:text-[#22A447] transition-colors"
          >
            All Industry Applications
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, idx) => (
            <Reveal key={industry.slug} delay={idx * 0.05}>
              <Link
                href={`/industries/${industry.slug}`}
                className="group relative block h-72 overflow-hidden rounded-xl bg-[#14532D] shadow-sm"
              >
                <Image
                  src={industry.heroImage}
                  alt={industry.homeLabel}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#092413]/90 via-[#0E3820]/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="font-heading text-xl font-bold">
                    {industry.homeLabel}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-emerald-100/90">
                    {industry.shortDescription}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4ADE80] group-hover:text-white transition-colors">
                    Explore Sector
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
