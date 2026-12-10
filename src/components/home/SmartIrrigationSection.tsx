import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CloudRain, Gauge, Radio, Smartphone } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";

const smartCapabilities = [
  {
    icon: CloudRain,
    title: "Weather-Adaptive Scheduling",
    description:
      "Controllers automatically scale runtimes using local evapotranspiration, temperature, and rainfall conditions.",
  },
  {
    icon: Radio,
    title: "Root-Zone Soil Sensing",
    description:
      "Buried moisture probes and rain sensors prevent irrigation cycles when root zones already hold sufficient water.",
  },
  {
    icon: Gauge,
    title: "Real-Time Flow & Leak Alerts",
    description:
      "Mainline flow monitoring detects abnormal surges or valve faults and automatically isolates affected zones.",
  },
  {
    icon: Smartphone,
    title: "Central & Remote Control",
    description:
      "Monitor multiple blocks, pause schedules, and inspect station logs from desktop or mobile interfaces.",
  },
];

export function SmartIrrigationSection() {
  return (
    <section className="relative overflow-hidden bg-[#14532D] py-20 lg:py-24 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left copy */}
        <div className="lg:col-span-6">
          <Reveal>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#38BDF8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22A447]" />
              Smart Irrigation Technology
            </div>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Automated Precision Driven by Live Field Conditions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-emerald-100/85 sm:text-lg">
              Replace guesswork and rigid seasonal timers with responsive
              irrigation automation. Design Irrigation connects controllers,
              flow meters, and moisture sensors to deliver water only when
              crops and landscapes truly require it.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {smartCapabilities.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <Icon className="h-5 w-5 text-[#4ADE80]" />
                    <h3 className="mt-2.5 font-heading text-sm font-bold text-white">
                      {cap.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-emerald-100/80">
                      {cap.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-9">
              <Link
                href="/solutions#smart-irrigation-systems"
                className="inline-flex items-center gap-2 rounded-lg bg-[#168AAD] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#137493] transition-colors"
              >
                Discover Smart Irrigation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Right image */}
        <div className="lg:col-span-6">
          <Reveal delay={0.1}>
            <div className="relative h-80 sm:h-[440px] w-full overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
              <Image
                src="/images/smart-irrigation.jpg"
                alt="Smart automated irrigation monitoring and water delivery"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2E19]/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/15 bg-[#0E3820]/85 p-4 backdrop-blur-md">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4ADE80]">
                  Closed-Loop Water Efficiency
                </p>
                <p className="mt-1 text-sm text-emerald-50">
                  Integrating ET weather intelligence with soil-moisture
                  telemetry prevents overwatering and reduces pump runtime.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
