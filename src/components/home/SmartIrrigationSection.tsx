import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function SmartIrrigationSection() {
  return (
    <section className="relative bg-white">
      {/* Clean White Editorial Split Section */}
      <div className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Clean Rectangular Photo */}
            <div className="lg:col-span-5">
              <Reveal>
                <div className="relative h-80 w-full overflow-hidden bg-[#F5F8F5] shadow-xs sm:h-[430px] lg:h-[470px]">
                  <Image
                    src="/images/hero-irrigation.jpg"
                    alt="Design Irrigation smart water management and engineering infrastructure"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </div>
              </Reveal>
            </div>

            {/* Right Editorial Statement + Signature + Sharp Outlined CTA */}
            <div className="lg:col-span-7">
              <Reveal delay={0.08}>
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#2F462F]">
                  <span className="h-[2px] w-7 bg-[#D6B13A]" />
                  <span>Smart Irrigation Technology</span>
                </div>

                <blockquote className="mt-6 font-heading text-2xl font-light leading-[1.42] text-[#1E293B] sm:text-3xl lg:text-[2.05rem]">
                  &ldquo;We deliver prompt, modern irrigation automation built for{" "}
                  <strong className="font-bold text-[#0F172A]">
                    economy, simplicity, flexibility, and dependability.
                  </strong>{" "}
                  Associated with{" "}
                  <strong className="font-bold text-[#0F172A]">
                    Rain Bird smart irrigation systems and PEM Fountains, Canada,
                  </strong>{" "}
                  our qualified team executes automated landscape and
                  agricultural projects across South India from{" "}
                  <strong className="font-bold text-[#0F172A]">
                    site analysis and system design to turnkey installation and
                    lifetime service.
                  </strong>
                  &rdquo;
                </blockquote>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-[#E2E8F0] pt-6">
                  <div>
                    <p className="font-heading text-base font-bold text-[#0F172A]">
                      Design Irrigation
                    </p>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      Intelligent Solutions for a Greener Tomorrow
                    </p>
                  </div>

                  <Link
                    href="/solutions#smart-irrigation-systems"
                    className="inline-flex items-center gap-3 border border-[#334155] bg-white px-6 py-3.5 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#0F172A] hover:text-white"
                  >
                    <span>Discover Smart Irrigation</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {/* Smart Irrigation Benefits Editorial Callout Card */}
      <div className="bg-white pb-16 pt-2">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border-l-4 border-[#D6B13A] bg-[#FAF8F2] px-7 py-8 shadow-[0_6px_24px_rgba(29,45,27,0.06)] sm:px-12 sm:py-10">
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
              {/* Left Botanical Emblem */}
              <div className="shrink-0 text-[#2F462F]">
                <svg
                  viewBox="0 0 80 110"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-20 w-16 sm:h-24 sm:w-20"
                >
                  <path d="M40 4L33 22L40 28L47 22L40 4Z" />
                  <path d="M38 30C29 24 22 25 18 30C23 36 30 37 38 34V30Z" />
                  <path d="M42 30C51 24 58 25 62 30C57 36 50 37 42 34V30Z" />
                  <path d="M38 40C24 34 14 38 11 45C17 52 28 53 38 46V40Z" />
                  <path d="M42 40C56 34 66 38 69 45C63 52 52 53 42 46V40Z" />
                  <path d="M16 56V104H38V74C29 70 21 63 16 56Z" />
                  <path d="M64 56C59 63 51 70 42 74V104H64V56Z" />
                  <rect x="38.5" y="28" width="3" height="76" />
                </svg>
              </div>

              {/* Right Heading & Inline Benefits Summary */}
              <div>
                <h3 className="font-heading text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
                  Smart Irrigation Benefits
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#374151] sm:text-base">
                  <strong className="font-bold text-[#111827]">
                    Please note:
                  </strong>{" "}
                  Modern automated irrigation delivers{" "}
                  <strong className="font-semibold text-[#111827]">
                    Economy
                  </strong>{" "}
                  (Save Water &amp; Cost),{" "}
                  <strong className="font-semibold text-[#111827]">
                    Simplicity
                  </strong>{" "}
                  (Easy to Manage),{" "}
                  <strong className="font-semibold text-[#111827]">
                    Flexibility
                  </strong>{" "}
                  (Adapt to Your Needs),{" "}
                  <strong className="font-semibold text-[#111827]">
                    Dependability
                  </strong>{" "}
                  (On-Time Performance), and{" "}
                  <strong className="font-semibold text-[#111827]">
                    Expert Support
                  </strong>{" "}
                  (Always With You) by{" "}
                  <strong className="font-bold text-[#111827]">
                    Design Irrigation
                  </strong>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
