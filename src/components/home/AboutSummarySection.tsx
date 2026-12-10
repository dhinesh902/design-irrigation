import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Eye, Droplet } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function AboutSummarySection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <Reveal>
            <div className="relative h-80 sm:h-[460px] w-full overflow-hidden rounded-2xl border border-[#E2EBE2] shadow-md">
              <Image
                src="/images/about-engineering.jpg"
                alt="Design Irrigation agricultural water engineering in the field"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <Reveal delay={0.08}>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#168AAD]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22A447]" />
              About Design Irrigation
            </div>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#14532D] sm:text-4xl">
              Committed to Smarter Water Stewardship & Modern Irrigation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              Design Irrigation delivers engineered irrigation hardware,
              filtration headworks, and automated control solutions for farms,
              commercial grounds, sports facilities, and residential landscapes.
              Every product line is selected and configured to balance hydraulic
              reliability with measurable water conservation.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-xl border border-[#E2EBE2] bg-[#F5F8F5]/70 p-4">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#14532D] text-white">
                  <Compass className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#14532D]">
                    Our Mission
                  </h3>
                  <p className="mt-1 text-sm text-[#4B5563]">
                    Equip growers and landscape managers with dependable,
                    water-efficient irrigation systems backed by practical
                    technical expertise.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-[#E2EBE2] bg-[#F5F8F5]/70 p-4">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#22A447] text-white">
                  <Eye className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#14532D]">
                    Our Vision
                  </h3>
                  <p className="mt-1 text-sm text-[#4B5563]">
                    Advance sustainable agriculture and resilient green spaces
                    where every drop of water is delivered with precision.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-[#E2EBE2] bg-[#F5F8F5]/70 p-4">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#168AAD] text-white">
                  <Droplet className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#14532D]">
                    Commitment to Water Conservation
                  </h3>
                  <p className="mt-1 text-sm text-[#4B5563]">
                    From pressure-compensating drip emitters to sensor-interlocked
                    controllers, conservation guides every hydraulic design.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#14532D] hover:text-[#22A447] transition-colors"
              >
                Learn More About Our Company
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
