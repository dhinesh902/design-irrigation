import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { solutions } from "@/data/solutions";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function SolutionsGrid() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Our Solutions"
            title="Integrated Irrigation Systems Built for Every Terrain"
            description="From broadacre crop rows and vineyards to commercial campuses and athletic turf, we engineer complete water-delivery ecosystems."
          />
          <Link
            href="/solutions"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#14532D] hover:text-[#22A447] transition-colors"
          >
            View All Solutions
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution, idx) => (
            <Reveal key={solution.slug} delay={idx * 0.06}>
              <Link
                href={`/solutions#${solution.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E2EBE2] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#22A447]/50 hover:shadow-lg"
              >
                <div className="relative h-56 w-full overflow-hidden bg-[#F5F8F5]">
                  <Image
                    src={solution.heroImage}
                    alt={solution.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <span className="absolute left-4 bottom-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#14532D] shadow-sm">
                    {solution.highlightTag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-[#14532D] group-hover:text-[#22A447] transition-colors">
                      {solution.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                      {solution.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#168AAD] group-hover:text-[#14532D] transition-colors">
                    Explore More
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
