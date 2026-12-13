import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Leaf,
  Droplets,
  Wifi,
  TrendingUp,
  Clock,
  Sprout,
  Settings,
  ShieldCheck,
  Handshake,
  SlidersHorizontal,
  PiggyBank,
} from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";

const telemetryNodes = [
  { label: "Sustainable Growth", icon: Sprout, offset: "mt-8" },
  { label: "Water Efficiency", icon: Droplets, offset: "mt-2" },
  { label: "Smart Connect", icon: Wifi, offset: "-mt-4" },
  { label: "Higher Productivity", icon: TrendingUp, offset: "mt-2" },
  { label: "Smart Automation", icon: Clock, offset: "mt-8" },
];

const benefits = [
  {
    icon: PiggyBank,
    title: "Economy",
    subtitle: "Save Water & Cost",
  },
  {
    icon: Settings,
    title: "Simplicity",
    subtitle: "Easy to Manage",
  },
  {
    icon: SlidersHorizontal,
    title: "Flexibility",
    subtitle: "Adapt to Your Needs",
  },
  {
    icon: ShieldCheck,
    title: "Dependability",
    subtitle: "On-Time Performance",
  },
  {
    icon: Handshake,
    title: "Expert Support",
    subtitle: "Always With You",
  },
];

export function SmartIrrigationSection() {
  return (
    <section className="relative overflow-hidden bg-white pt-16 lg:pt-20">
      {/* Right-side full-bleed sprinkler background with soft left white mist fade */}
      <div className="relative lg:static">
        <div className="relative h-80 w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-[85%] lg:w-[58%]">
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/076/720/461/small/center-pivot-irrigation-system-in-field-photo.jpg"
            alt="Smart irrigation controller and automated turf sprinklers"
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center w-full h-full"
          />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-white via-white/80 via-30% to-transparent lg:block" />
          <div className="absolute inset-0 hidden bg-gradient-to-t from-white via-transparent to-transparent lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/85 via-transparent to-transparent lg:hidden" />

          {/* Telemetry Nodes Arc + Smart Controller Visual */}
          <div className="pointer-events-none absolute inset-x-4 top-6 flex flex-col items-center lg:left-24 lg:right-6 lg:top-10">
            <div className="hidden sm:flex items-start justify-center gap-3 md:gap-5">
              {telemetryNodes.map((node) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.label}
                    className={`flex flex-col items-center text-center ${node.offset}`}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/75 bg-[#168AAD]/45 text-white shadow-[0_0_20px_rgba(56,189,248,0.45)] backdrop-blur-xs md:h-12 md:w-12">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="mt-1.5 max-w-[82px] text-[10px] font-bold leading-tight text-white drop-shadow">
                      {node.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Sleek Smart Controller Display Unit */}
            <div className="mt-5 hidden sm:block rounded-2xl border-4 border-white/90 bg-[#0F2E1D] p-3.5 shadow-2xl w-52">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#22A447] text-white">
                    <Leaf className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-heading text-xs font-bold leading-tight text-white">
                    Smart
                    <br />
                    Irrigation
                  </span>
                </div>
                <span className="h-2 w-2 rounded-full bg-[#4ADE80] animate-pulse" />
              </div>
              <div className="mt-2.5 flex items-center justify-around text-emerald-200">
                <Droplets className="h-4 w-4 text-[#38BDF8]" />
                <TrendingUp className="h-4 w-4 text-[#4ADE80]" />
                <Settings className="h-4 w-4 text-white/80" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl lg:max-w-2xl">
          <Reveal>
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#1B7F37]">
              <span className="h-[2px] w-7 bg-[#22A447]" />
              <span>Smart Irrigation Technology</span>
            </div>

            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl lg:text-[2.75rem] leading-[1.1]">
              Intelligent Solutions for{" "}
              <span className="block">
                a <span className="text-[#1B7F37]">Greener</span> Tomorrow
              </span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#374151] sm:text-base">
              We are capable of prompt execution of work by utilizing modern
              technology that ensures satisfied customers and recommend
              automation, which is a breakthrough in the field of irrigation,
              for the reasons of economy, simplicity, flexibility and
              dependability for past years.
            </p>

            {/* Two Leaf Bullet Paragraphs */}
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#22A447] text-white shadow-xs">
                  <Leaf className="h-4 w-4" />
                </div>
                <p className="text-xs leading-relaxed text-[#4B5563] sm:text-[13px]">
                  The highlight of our company is associated with world-renowned{" "}
                  <strong className="text-[#14532D]">
                    Rain Bird smart irrigation systems
                  </strong>{" "}
                  and with{" "}
                  <strong className="text-[#14532D]">
                    PEM Fountains, Canada
                  </strong>
                  . Design Irrigation consists of a well-qualified and
                  well-trained team in the field of Landscape Irrigation, giving
                  us an edge in the market to execute landscape projects both
                  large and small efficiently to international standards and
                  within committed timelines.
                </p>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#22A447] text-white shadow-xs">
                  <Leaf className="h-4 w-4" />
                </div>
                <p className="text-xs leading-relaxed text-[#4B5563] sm:text-[13px]">
                  Another significance is the successful completion of numerous{" "}
                  <strong className="text-[#14532D]">
                    Automated Landscape Irrigation Projects in South India
                  </strong>{" "}
                  over the years. At Design Irrigation, we deliver Site Analysis,
                  System Design &amp; Execution, Equipment Specification &amp;
                  Quotation, Equipment Procuring, Installation, Customer
                  Service, Quality Assurance, and Sales &amp; Services of
                  Landscape Irrigation and Fountain Products.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href="/solutions#smart-irrigation-systems"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#14532D] py-2 pl-5 pr-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#1B7F37] transition-colors sm:text-sm"
              >
                <span>Discover Smart Irrigation</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#14532D]">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Overlapping White "SMART IRRIGATION BENEFITS" Bar */}
        <div className="mt-10 rounded-2xl border border-[#DCE7DD] bg-white px-5 py-5 shadow-[0_16px_45px_rgba(20,83,45,0.09)] sm:px-7">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-2">
              <p className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#1B7F37] sm:text-sm">
                Smart Irrigation
                <br />
                Benefits
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-10 lg:grid-cols-5 lg:divide-x lg:divide-[#E2EBE2]">
              {benefits.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex flex-col items-center text-center lg:px-3"
                  >
                    <Icon className="h-6 w-6 text-[#22A447]" />
                    <p className="mt-2 font-heading text-sm font-bold text-[#111827]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#4B5563]">
                      {item.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Trusted Technology Partners Strip */}
      <div className="relative mt-10 border-t border-[#E2EBE2] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-stretch justify-between gap-6 px-4 py-6 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          {/* Left Deep Green Badge */}
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-[#14532D] px-5 py-3 text-white shadow-sm">
              <p className="font-heading text-xs font-bold leading-snug sm:text-sm">
                Our Trusted
                <br />
                Technology Partners
              </p>
            </div>
          </div>

          {/* Partner Wordmarks */}
          <div className="flex flex-wrap items-center gap-8 sm:gap-12">
            {/* Rain Bird Wordmark */}
            <div className="flex items-center gap-2 border-r border-[#E2EBE2] pr-8">
              <span className="font-heading text-xl font-black tracking-tight text-[#14532D] sm:text-2xl">
                RAIN<span className="text-[#22A447]">BIRD</span>
              </span>
            </div>

            {/* PEM Fountains Canada Wordmark */}
            <div className="flex flex-col leading-none">
              <div className="flex items-center gap-1.5">
                <span className="font-heading text-xl font-extrabold tracking-widest text-[#1F2937] sm:text-2xl">
                  PEM
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block h-3.5 w-3.5 rotate-45 rounded-xs bg-red-600"
                />
              </div>
              <span className="mt-1 text-[10px] font-bold tracking-[0.22em] text-[#4B5563] uppercase">
                Fountains Canada
              </span>
            </div>
          </div>
        </div>

        {/* Bottom-right fresh green wave accent */}
        <svg
          viewBox="0 0 1440 36"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none block h-6 w-full"
        >
          <path
            d="M720,36 C980,30 1240,12 1440,0 L1440,36 Z"
            fill="url(#smartPartnerWave)"
          />
          <defs>
            <linearGradient id="smartPartnerWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#86EFAC" stopOpacity="0.6" />
              <stop offset="55%" stopColor="#22A447" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#14532D" stopOpacity="0.95" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
