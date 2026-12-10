import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { industries } from "@/data/industries";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Discover tailored irrigation applications across agriculture and farming, residential landscapes, commercial developments, sports fields, golf courses, and greenhouses.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Specialized Irrigation Applications Across Every Sector"
        description="From broadacre farms and protected greenhouses to championship golf courses and urban landscapes, explore how our systems adapt to sector demands."
        image="/images/industries/agriculture.jpg"
        breadcrumbs={[{ label: "Industries" }]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2EBE2] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#22A447]/60 hover:shadow-lg"
              >
                <div className="relative h-60 w-full overflow-hidden bg-[#F5F8F5]">
                  <Image
                    src={industry.heroImage}
                    alt={industry.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h2 className="font-heading text-xl font-bold text-[#14532D] group-hover:text-[#22A447] transition-colors">
                      {industry.name}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                      {industry.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#F0F5F0] pt-4 text-sm font-semibold text-[#14532D]">
                    <span>View Industry Solutions</span>
                    <ArrowRight className="h-4 w-4 text-[#22A447] transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
