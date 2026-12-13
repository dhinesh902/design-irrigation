import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Sprout,
  Trees,
  Droplets,
  CloudRain,
  Cpu,
  Gauge,
} from "lucide-react";
import { solutions } from "@/data/solutions";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

const solutionIcons: Record<string, React.ReactNode> = {
  "agricultural-irrigation": <Sprout className="h-5 w-5" />,
  "landscape-irrigation": <Trees className="h-5 w-5" />,
  "drip-irrigation": <Droplets className="h-5 w-5" />,
  "sprinkler-irrigation": <CloudRain className="h-5 w-5" />,
  "smart-irrigation-systems": <Cpu className="h-5 w-5" />,
  "water-management-solutions": <Gauge className="h-5 w-5" />,
};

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
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#14532D] py-2 pl-5 pr-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1B7F37] transition-colors"
          >
            <span>View All Solutions</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#14532D]">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution, idx) => (
            <Reveal key={solution.slug} delay={idx * 0.06}>
              <Link
                href={`/solutions#${solution.slug}`}
                className="group relative block h-[380px] overflow-hidden rounded-2xl border border-[#DCE7DD] bg-[#F5F8F5] shadow-[0_10px_30px_rgba(20,83,45,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#22A447]/60 hover:shadow-[0_18px_40px_rgba(20,83,45,0.12)]"
              >
                <Image
                  src={solution.heroImage}
                  alt={solution.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />

                {/* Top Tag & Index Pill */}
                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#14532D] shadow-xs backdrop-blur-xs">
                    {solution.highlightTag}
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#14532D]/85 font-heading text-[11px] font-bold text-white backdrop-blur-xs">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Floating Inset White Card */}
                <div className="absolute inset-x-3.5 bottom-3.5 rounded-xl bg-white p-5 shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF7ED] text-[#1B7F37] transition-colors group-hover:bg-[#22A447] group-hover:text-white">
                      {solutionIcons[solution.slug] ?? (
                        <Droplets className="h-5 w-5" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-heading text-base font-bold text-[#111827] group-hover:text-[#14532D] transition-colors">
                        {solution.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#4B5563]">
                        {solution.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#F0F5F0] pt-3 text-xs font-semibold text-[#1B7F37]">
                    <span>Explore More</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EAF7ED] text-[#1B7F37] transition-colors group-hover:bg-[#14532D] group-hover:text-white">
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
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
