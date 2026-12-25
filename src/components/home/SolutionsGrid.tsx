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
import { Reveal } from "@/components/ui/MotionPrimitives";

const solutionIcons: Record<string, React.ReactNode> = {
  "agricultural-irrigation": <Sprout className="h-7 w-7" strokeWidth={1.5} />,
  "landscape-irrigation": <Trees className="h-7 w-7" strokeWidth={1.5} />,
  "drip-irrigation": <Droplets className="h-7 w-7" strokeWidth={1.5} />,
  "sprinkler-irrigation": <CloudRain className="h-7 w-7" strokeWidth={1.5} />,
  "smart-irrigation-systems": <Cpu className="h-7 w-7" strokeWidth={1.5} />,
  "water-management-solutions": <Gauge className="h-7 w-7" strokeWidth={1.5} />,
};

export function SolutionsGrid() {
  return (
    <section className="bg-[#E8F5F1] py-20 lg:py-24 border-y border-[#8BCBC1]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-block border-b-2 border-[#176B70] pb-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#176B70]">
              Our Solutions
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#123C46] sm:text-4xl">
              Integrated Irrigation Systems Built for Every Terrain
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3E626A] sm:text-base">
              From broadacre crop rows and vineyards to commercial campuses and
              athletic turf, we engineer complete water-delivery ecosystems.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution, idx) => (
            <Reveal key={solution.slug} delay={idx * 0.05}>
              <Link
                href={`/solutions#${solution.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-[0_10px_30px_rgba(18,60,70,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(18,60,70,0.12)]"
              >
                {/* Top Clean Photo */}
                <div className="relative h-52 w-full overflow-hidden bg-[#8BCBC1]">
                  <Image
                    src={solution.heroImage}
                    alt={solution.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#123C46] shadow-xs">
                    {solution.highlightTag}
                  </span>
                </div>

                {/* Signature Olive Hover Seam */}
                <div className="h-[3px] w-full bg-transparent transition-colors duration-300 group-hover:bg-[#176B70]" />

                {/* Overlapping Circular Icon Medallion */}
                <div className="relative z-10 -mt-10 flex justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#123C46] shadow-[0_6px_22px_rgba(0,0,0,0.1)] transition-colors duration-300 group-hover:bg-[#176B70] group-hover:text-white">
                    {solutionIcons[solution.slug] ?? (
                      <Droplets className="h-7 w-7" strokeWidth={1.5} />
                    )}
                  </div>
                </div>

                {/* Centered Title & Description */}
                <div className="flex flex-1 flex-col justify-between px-6 pb-7 pt-4 text-center">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#123C46] transition-colors group-hover:text-[#123C46]">
                      {solution.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#3E626A] sm:text-sm">
                      {solution.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#123C46] transition-colors group-hover:text-[#176B70]">
                    <span>Explore More</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2.5 rounded-md bg-[#176B70] px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.15em] text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#123C46]"
          >
            <span>View All Solutions</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
