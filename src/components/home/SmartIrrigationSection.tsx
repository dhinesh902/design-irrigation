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
                <div className="relative h-80 w-full overflow-hidden bg-[#F2F7FA] shadow-xs sm:h-[430px] lg:h-[470px]">
                  <img
                    src="https://i.pinimg.com/originals/5a/dd/52/5add52c003e75c00775a8a47d107abcf.jpg?nii=t"
                    alt="Design Irrigation smart water management and engineering infrastructure"

                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </div>
              </Reveal>
            </div>

            {/* Right Editorial Statement + Signature + Sharp Outlined CTA */}
            <div className="lg:col-span-7">
              <Reveal delay={0.08}>
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F172A]">
                  <span className="h-[2px] w-7 bg-[#0076B6]" />
                  <span>Smart Irrigation Technology</span>
                </div>

                <blockquote className="mt-6 font-heading text-2xl font-light leading-[1.42] text-[#0F172A] sm:text-3xl lg:text-[2.05rem]">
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

                <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-[#CBE3F2] pt-6">
                  <div>
                    <p className="font-heading text-base font-bold text-[#0F172A]">
                      Design Irrigation
                    </p>
                    <p className="mt-0.5 text-xs text-[#0F172A]">
                      Intelligent Solutions for a Greener Tomorrow
                    </p>
                  </div>

                  <Link
                    href="/solutions#smart-irrigation-systems"
                    className="inline-flex items-center gap-3 border border-[#26619C] bg-white px-6 py-3.5 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#26619C] hover:text-white"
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

      {/* Smart Irrigation Benefits Visual Callout Card */}
      <div className="bg-white pb-16 pt-2">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-[#CBE3F2] bg-[#F2F7FA] shadow-[0_12px_32px_rgba(38,97,156,0.08)]">
            <div className="grid grid-cols-1 items-center lg:grid-cols-12">
              <div className="relative min-h-[240px] w-full overflow-hidden bg-white sm:min-h-[300px] lg:col-span-5 lg:h-full">
                <Image
                  src="https://www.hydropoint.com/wp-content/uploads/What-is-smart-irrigation-1.jpeg"
                  alt="Smart irrigation technology benefits and automated water control"
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="px-7 py-8 sm:px-10 sm:py-10 lg:col-span-7">
                <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0076B6]">
                  <span className="h-[2px] w-6 bg-[#0076B6]" />
                  <span>Key Advantages</span>
                </div>
                <h3 className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                  Smart Irrigation Benefits
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#0F172A] sm:text-base">
                  <strong className="font-bold text-[#0F172A]">
                    Please note:
                  </strong>{" "}
                  Modern automated irrigation delivers{" "}
                  <strong className="font-semibold text-[#0F172A]">
                    Economy
                  </strong>{" "}
                  (Save Water &amp; Cost),{" "}
                  <strong className="font-semibold text-[#0F172A]">
                    Simplicity
                  </strong>{" "}
                  (Easy to Manage),{" "}
                  <strong className="font-semibold text-[#0F172A]">
                    Flexibility
                  </strong>{" "}
                  (Adapt to Your Needs),{" "}
                  <strong className="font-semibold text-[#0F172A]">
                    Dependability
                  </strong>{" "}
                  (On-Time Performance), and{" "}
                  <strong className="font-semibold text-[#0F172A]">
                    Expert Support
                  </strong>{" "}
                  (Always With You) by{" "}
                  <strong className="font-bold text-[#0F172A]">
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
