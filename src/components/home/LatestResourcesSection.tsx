import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { resources } from "@/data/resources";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function LatestResourcesSection() {
  const featuredResources = resources
    .filter((r) => r.featuredOnHome)
    .slice(0, 4);

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Latest News & Resources"
            title="Irrigation Guides, Technical Insights & Updates"
            description="Stay informed with engineering articles, water conservation strategies, and system design checklists."
          />
          <Link
            href="/resources"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#14532D] hover:text-[#22A447] transition-colors"
          >
            Visit Resource Center
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {featuredResources.map((item, idx) => (
            <Reveal key={item.slug} delay={idx * 0.05}>
              <Link
                href={`/resources/${item.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E2EBE2] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#22A447]/60 hover:shadow-md"
              >
                <div className="relative h-44 w-full overflow-hidden bg-[#F5F8F5]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#168AAD]">
                      <span>{item.category}</span>
                      <span className="text-[#4B5563] font-normal normal-case">
                        {item.readTime}
                      </span>
                    </div>
                    <h3 className="mt-2 font-heading text-base font-bold text-[#14532D] group-hover:text-[#22A447] transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#4B5563]">
                      {item.summary}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D]">
                    <BookOpen className="h-3.5 w-3.5 text-[#22A447]" />
                    Read Article
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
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
