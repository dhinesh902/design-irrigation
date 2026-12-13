import Image from "next/image";
import Link from "next/link";
import {
  Droplets,
  Sprout,
  Settings,
  ShieldCheck,
  Handshake,
  Globe,
  Leaf,
  ArrowRight,
  Wifi,
} from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";

const advantages = [
  {
    title: "Water Efficiency",
    description: "Maximize crop yield with minimal water.",
    icon: Droplets,
  },
  {
    title: "Higher Productivity",
    description: "Grow more, with better irrigation control.",
    icon: Sprout,
  },
  {
    title: "Advanced Technology",
    description: "Smart and automated irrigation systems.",
    icon: Settings,
  },
  {
    title: "Long Life",
    description: "Durable solutions for long-term performance.",
    icon: ShieldCheck,
  },
  {
    title: "Expert Support",
    description: "Dedicated support at every step.",
    icon: Handshake,
  },
  {
    title: "Sustainable Future",
    description: "Conserve water, protect nature.",
    icon: Globe,
  },
];

export function WhyChooseSection() {
  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-24">
      {/* Right-side full-bleed background photography with soft left white fade */}
      <div className="relative lg:static">
        <div className="relative h-72 w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[58%]">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq4nABKOQeK1PzJtyPWKBdyQVQWyAFVVc2V4JZ2VUVoxsuawWjmx3GznY&s=10"
            alt="Smart automated sprinkler irrigation technology in green agricultural field"
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center w-full h-full"
          />
          {/* Soft horizontal white-to-transparent mist blend */}
          <div className="absolute inset-0 hidden bg-gradient-to-r from-white via-white/70 via-25% to-transparent lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-transparent to-transparent lg:hidden" />

          {/* Floating Smart Telemetry Arc Overlay */}
          <div className="pointer-events-none absolute right-6 top-8 hidden sm:flex lg:right-16 lg:top-14 flex-col items-center">
            <div className="relative flex items-center gap-6 rounded-full border border-white/30 bg-[#168AAD]/20 px-6 py-3 backdrop-blur-xs shadow-lg">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/25 text-white shadow-inner">
                <Wifi className="h-5 w-5" />
              </div>
              <div className="-mt-5 flex h-13 w-13 items-center justify-center rounded-full border-2 border-white/80 bg-[#168AAD]/45 text-white shadow-md">
                <Droplets className="h-6 w-6" />
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/25 text-white shadow-inner">
                <Sprout className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Reveal>
            {/* Eyebrow Pill with Side Hairlines */}
            <div className="inline-flex items-center gap-3">
              <span className="hidden h-[1px] w-10 bg-[#22A447]/60 sm:inline-block" />
              <span className="inline-flex items-center gap-2 rounded-full border border-[#22A447]/45 bg-white/95 px-4 py-1.5 text-xs font-bold text-[#14532D] shadow-xs">
                <Leaf className="h-3.5 w-3.5 text-[#22A447]" />
                Why Choose Design Irrigation
              </span>
              <span className="hidden h-[1px] w-16 bg-[#22A447]/60 sm:inline-block" />
            </div>

            <h2 className="mt-5 font-heading text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl leading-[1.08]">
              Smart Irrigation{" "}
              <span className="block text-[#1B7F37]">Technology</span>
            </h2>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#4B5563]">
              Innovative solutions for efficient water management and
              sustainable agriculture.
            </p>

            {/* Accent Progress Bar */}
            <div className="mt-4 flex h-1 w-28 overflow-hidden rounded-full bg-[#E2EBE2]">
              <div className="h-full w-10 rounded-full bg-[#22A447]" />
            </div>
          </Reveal>

          {/* 2x3 Compact Feature Cards */}
          <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {advantages.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.04}>
                  <div className="group flex items-center gap-3.5 rounded-2xl border border-[#E2EBE2] bg-white/95 p-3.5 shadow-[0_8px_24px_rgba(20,83,45,0.06)] backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22A447]/60 hover:shadow-[0_12px_28px_rgba(20,83,45,0.1)]">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1B7F37] text-white shadow-xs transition-colors group-hover:bg-[#14532D]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading text-sm font-bold text-[#111827]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-snug text-[#4B5563]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* CTA Pill Button */}
          <div className="mt-8 flex items-center gap-5">
            <Link
              href="/solutions"
              className="inline-flex items-center gap-3 rounded-full bg-[#14532D] py-2.5 pl-6 pr-3 text-sm font-semibold text-white shadow-md hover:bg-[#1B7F37] transition-colors"
            >
              <span>Explore Our Solutions</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#14532D]">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
            <span className="hidden h-[1px] w-24 bg-[#22A447]/40 sm:inline-block" />
          </div>
        </div>
      </div>

      {/* Bottom Flowing Green Wave Accent */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 overflow-hidden">
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          <path
            d="M420,90 C680,78 980,45 1220,25 C1320,17 1390,4 1440,0 L1440,90 Z"
            fill="url(#whyWaveGrad)"
          />
          <defs>
            <linearGradient id="whyWaveGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#86EFAC" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#22A447" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#14532D" stopOpacity="0.95" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
