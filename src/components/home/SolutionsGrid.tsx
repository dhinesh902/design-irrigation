import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CloudRain,
  Cpu,
  Droplets,
  Gauge,
  MapPin,
  Sparkles,
  Sprout,
  Trees,
} from "lucide-react";
import { solutions } from "@/data/solutions";
import { Reveal } from "@/components/ui/MotionPrimitives";

const solutionIcons: Record<string, React.ReactNode> = {
  "agricultural-irrigation": <Sprout className="h-4 w-4" strokeWidth={2} />,
  "landscape-irrigation": <Trees className="h-4 w-4" strokeWidth={2} />,
  "drip-irrigation": <Droplets className="h-4 w-4" strokeWidth={2} />,
  "sprinkler-irrigation": <CloudRain className="h-4 w-4" strokeWidth={2} />,
  "smart-irrigation-systems": <Cpu className="h-4 w-4" strokeWidth={2} />,
  "water-management-solutions": <Gauge className="h-4 w-4" strokeWidth={2} />,
};

const frontRowIcons = [Droplets, MapPin, CheckCircle2];

function splitTitleForBack(title: string): { lead: string; accent: string } {
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) {
    return { lead: "", accent: title.toUpperCase() };
  }
  const accent = words[words.length - 1].toUpperCase();
  const lead = words.slice(0, -1).join(" ").toUpperCase();
  return { lead, accent };
}

export function SolutionsGrid() {
  return (
    <section className="border-y border-[#CBE3F2] bg-[#F2F7FA] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-block border-b-2 border-[#0076B6] pb-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0076B6]">
              Our Solutions
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Integrated Irrigation Systems Built for Every Terrain
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#0F172A] sm:text-base">
              From broadacre crop rows and vineyards to commercial campuses and
              athletic turf, we engineer complete water-delivery ecosystems.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution, idx) => {
            const { lead, accent } = splitTitleForBack(solution.title);
            const tagKeyword = solution.slug.split("-")[0].toUpperCase();
            const frontRows = solution.applications.slice(0, 3);
            const backBenefits = solution.benefits.slice(0, 3);

            return (
              <Reveal key={solution.slug} delay={idx * 0.05}>
                <Link
                  href={`/solutions#${solution.slug}`}
                  aria-label={`${solution.title} — ${solution.highlightTag}`}
                  className="group block h-[470px] w-full [perspective:1200px] focus:outline-none"
                >
                  <div className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus-visible:[transform:rotateY(180deg)] motion-reduce:transition-none">
                    {/* FRONT VIEW (Initially Displayed) */}
                    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[0px] border border-[#CBE3F2] bg-white p-6 shadow-[0_14px_36px_rgba(38,97,156,0.08)] [backface-visibility:hidden]">
                      {/* Top Accent Dots */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#0F172A]" />
                          <span className="h-1.5 w-1.5 rounded-full bg-[#0F172A]" />
                          <span className="h-1.5 w-1.5 rounded-full bg-[#0F172A]" />
                        </div>
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#0076B6]" />
                          <span className="h-1.5 w-1.5 rounded-full bg-[#0076B6]" />
                          <span className="h-1.5 w-1.5 rounded-full bg-[#0076B6]" />
                        </div>
                      </div>

                      {/* Center Circular Photo with Overlapping Arrow Medallion */}
                      <div className="my-2 flex items-center justify-center">
                        <div className="relative h-36 w-36 rounded-full border-2 border-[#CBE3F2] bg-[#F2F7FA] p-1.5 shadow-[0_10px_28px_rgba(0,118,182,0.14)] ring-4 ring-[#F2F7FA]">
                          <div className="relative h-full w-full overflow-hidden rounded-full">
                            <Image
                              src={solution.heroImage}
                              alt={solution.title}
                              fill
                              sizes="144px"
                              className="object-cover"
                            />
                          </div>

                          <span
                            aria-hidden="true"
                            className="absolute -bottom-1 -right-1 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#0F172A] text-[#CBE3F2] shadow-md"
                          >
                            <ArrowUpRight className="h-5 w-5" strokeWidth={2.2} />
                          </span>
                        </div>
                      </div>

                      {/* Centered Title & Highlight Tag */}
                      <div className="text-center">
                        <h3 className="font-heading text-lg font-extrabold uppercase tracking-wide text-[#0F172A] line-clamp-1">
                          {solution.title}
                        </h3>

                        <span className="mt-2.5 inline-block max-w-full truncate rounded-full border border-[#CBE3F2] bg-[#F2F7FA] px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#0076B6]">
                          {solution.highlightTag}
                        </span>
                      </div>

                      {/* Bottom 3 Application Rows */}
                      <ul className="mt-2 space-y-2.5 border-t border-[#CBE3F2]/70 pt-4">
                        {frontRows.map((item, rowIdx) => {
                          const RowIcon =
                            frontRowIcons[rowIdx % frontRowIcons.length];
                          return (
                            <li
                              key={item}
                              className="flex items-center gap-3 text-left"
                            >
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-[#CBE3F2]">
                                <RowIcon className="h-3.5 w-3.5" strokeWidth={2} />
                              </span>
                              <span className="line-clamp-1 text-xs font-medium text-[#0F172A]">
                                {item}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    {/* BACK VIEW (Displayed on Hover Flip) */}
                    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[0px] border border-[#CBE3F2] bg-white shadow-[0_18px_42px_rgba(38,97,156,0.16)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      {/* Top Dark Header Bar */}
                      <div className="flex items-center justify-between bg-[#0F172A] px-5 py-3">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2 w-2 rounded-full bg-[#0076B6]" />
                          <span className="h-2 w-2 rounded-full bg-[#CBE3F2]" />
                          <span className="h-2 w-2 rounded-full bg-white" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#CBE3F2]">
                          {solution.highlightTag}
                        </span>
                      </div>

                      {/* Floating Tag & Circular Solution Icon */}
                      <div className="flex items-center justify-between px-6 pt-4">
                        <span className="inline-block -rotate-3 rounded-full border border-[#CBE3F2] bg-[#F2F7FA] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#0076B6]">
                          {tagKeyword}
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#CBE3F2] bg-[#F2F7FA] text-[#0F172A]">
                          {solutionIcons[solution.slug] ?? (
                            <Droplets className="h-4 w-4" strokeWidth={2} />
                          )}
                        </span>
                      </div>

                      {/* Center Bold Split Headline */}
                      <div className="px-6 text-center">
                        {lead && (
                          <p className="font-heading text-sm font-extrabold uppercase tracking-[0.12em] text-[#0F172A]">
                            {lead}
                          </p>
                        )}
                        <span className="mt-2 inline-block rounded-full border border-[#CBE3F2] bg-[#CBE3F2]/75 px-5 py-1.5 font-heading text-base font-extrabold uppercase tracking-[0.1em] text-[#0F172A]">
                          {accent}
                        </span>
                      </div>

                      {/* Key Benefits List */}
                      <ul className="space-y-2.5 px-6">
                        {backBenefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2.5 text-left text-xs font-medium leading-snug text-[#0F172A]"
                          >
                            <Sparkles
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0076B6]"
                              aria-hidden="true"
                            />
                            <span className="line-clamp-2">{benefit}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Bottom CTA Footer */}
                      <div className="border-t border-[#CBE3F2]/70 bg-[#F2F7FA] px-6 py-4">
                        <span className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0076B6] px-5 py-2.5 font-heading text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-xs transition-colors group-hover:bg-[#26619C]">
                          <span>Explore Solution</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
