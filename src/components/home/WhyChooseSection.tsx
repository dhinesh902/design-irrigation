"use client";

import { useRef, useState } from "react";
import {
  Droplets,
  Sprout,
  Settings,
  ShieldCheck,
  Handshake,
  Globe,
  Leaf,
  ChevronLeft,
  ChevronRight,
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
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index: number) => {
    const clamped = Math.max(0, Math.min(index, advantages.length - 1));
    setActiveIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({
        left: card.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const children = Array.from(track.children) as HTMLElement[];
    if (children.length === 0) return;

    let closestIdx = 0;
    let minDistance = Infinity;
    for (let i = 0; i < children.length; i++) {
      const dist = Math.abs(children[i].offsetLeft - track.scrollLeft);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = i;
      }
    }
    if (closestIdx !== activeIndex) {
      setActiveIndex(closestIdx);
    }
  };

  return (
    <section
      className="relative overflow-x-clip bg-[#176B70] py-20 lg:py-24 bg-cover bg-center lg:bg-fixed"
      style={{ backgroundImage: "url('/images/smart-irrigation.jpg')" }}
    >
      {/* Cool Cerulean-Teal Translucent Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#176B70]/88 via-[#176B70]/86 to-[#123C46]/90"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Centered Emblem + Eyebrow + Heading */}
        <Reveal>
          <div className="mx-auto flex max-w-xl items-center justify-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-tl-2xl rounded-br-2xl border-2 border-[#269A91] bg-[#123C46] text-[#8BCBC1] shadow-md">
              <Leaf className="h-7 w-7" strokeWidth={1.6} />
            </div>
            <div className="text-left">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8BCBC1]">
                Why Choose Design Irrigation
              </p>
              <h2 className="mt-0.5 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Smart Irrigation Technology
              </h2>
            </div>
          </div>
        </Reveal>

        {/* Slidable Card Track + Subtle Edge Navigation */}
        <div className="relative mt-11">
          {/* Desktop Previous / Next Slide Arrows */}
          <button
            type="button"
            onClick={() => scrollToCard(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous advantage card"
            className="hidden lg:flex absolute -left-5 top-1/2 z-20 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#123C46] shadow-md transition-all hover:bg-[#123C46] hover:text-[#8BCBC1] disabled:pointer-events-none disabled:opacity-35"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => scrollToCard(activeIndex + 1)}
            disabled={activeIndex >= advantages.length - 1}
            aria-label="Next advantage card"
            className="hidden lg:flex absolute -right-5 top-1/2 z-20 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#123C46] shadow-md transition-all hover:bg-[#123C46] hover:text-[#8BCBC1] disabled:pointer-events-none disabled:opacity-35"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Horizontal Scroll-Snap Slidable Cards Container (3 visible on desktop, 2 on tablet, 1 on mobile) */}
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {advantages.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group relative w-full shrink-0 snap-start rounded-lg bg-white p-8 shadow-[0_14px_34px_rgba(18,60,70,0.16)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#123C46] hover:shadow-[0_20px_42px_rgba(18,60,70,0.28)] md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] sm:p-9"
                >
                  {/* Aqua Outline Icon Top-Left */}
                  <div className="inline-flex text-[#176B70] transition-transform duration-300 group-hover:scale-105 group-hover:text-[#8BCBC1]">
                    <Icon className="h-12 w-12" strokeWidth={1.35} />
                  </div>

                  {/* Card Title */}
                  <h3 className="mt-7 font-heading text-lg font-bold text-[#123C46] transition-colors duration-300 group-hover:text-white">
                    {item.title}
                  </h3>

                  {/* Card Description */}
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3E626A] transition-colors duration-300 group-hover:text-white/80">
                    {item.description}
                  </p>

                  {/* Subtle Bottom Accent Bar */}
                  <div className="mt-6 h-[2px] w-10 bg-transparent transition-all duration-300 group-hover:w-16 group-hover:bg-[#269A91]" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Centered Carousel Pagination Dots */}
        <div
          className="mt-5 flex items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Slide advantages"
        >
          {advantages.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show ${item.title}`}
                onClick={() => scrollToCard(idx)}
                className={`rounded-full transition-all duration-200 ${
                  isActive
                    ? "h-3 w-3 bg-white ring-2 ring-[#269A91]/60"
                    : "h-2 w-2 bg-white/40 hover:bg-white/75"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
