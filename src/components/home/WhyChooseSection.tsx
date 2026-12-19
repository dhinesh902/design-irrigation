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
      className="relative overflow-x-clip bg-[#D6B13A] py-20 lg:py-24 bg-cover bg-center lg:bg-fixed"
      style={{ backgroundImage: "url('/images/smart-irrigation.jpg')" }}
    >
      {/* Warm Golden-Olive Translucent Wash matching Reference Image 1 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#DFBC49]/85 via-[#D4AE38]/82 to-[#C8A12E]/86"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Centered Emblem + Eyebrow + Heading matching Reference Image 1 */}
        <Reveal>
          <div className="mx-auto flex max-w-xl items-center justify-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-tl-2xl rounded-br-2xl border-2 border-[#ECC95B] bg-[#2F462F] text-[#ECC95B] shadow-md">
              <Leaf className="h-7 w-7" strokeWidth={1.6} />
            </div>
            <div className="text-left">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#1D2D1B]/85">
                Why Choose Design Irrigation
              </p>
              <h2 className="mt-0.5 font-heading text-2xl font-extrabold tracking-tight text-[#1D2D1B] sm:text-3xl">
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
            className="hidden lg:flex absolute -left-5 top-1/2 z-20 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#2F462F] shadow-md transition-all hover:bg-[#2F462F] hover:text-[#ECC95B] disabled:pointer-events-none disabled:opacity-35"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => scrollToCard(activeIndex + 1)}
            disabled={activeIndex >= advantages.length - 1}
            aria-label="Next advantage card"
            className="hidden lg:flex absolute -right-5 top-1/2 z-20 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#2F462F] shadow-md transition-all hover:bg-[#2F462F] hover:text-[#ECC95B] disabled:pointer-events-none disabled:opacity-35"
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
                  className="group relative w-full shrink-0 snap-start rounded-lg bg-white p-8 shadow-[0_14px_34px_rgba(29,45,27,0.12)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#2F462F] hover:shadow-[0_20px_42px_rgba(29,45,27,0.22)] md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] sm:p-9"
                >
                  {/* Golden Outline Icon Top-Left */}
                  <div className="inline-flex text-[#E5BD42] transition-transform duration-300 group-hover:scale-105 group-hover:text-[#ECC95B]">
                    <Icon className="h-12 w-12" strokeWidth={1.35} />
                  </div>

                  {/* Card Title */}
                  <h3 className="mt-7 font-heading text-lg font-bold text-[#1D2D1B] transition-colors duration-300 group-hover:text-white">
                    {item.title}
                  </h3>

                  {/* Card Description */}
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5A6558] transition-colors duration-300 group-hover:text-white/80">
                    {item.description}
                  </p>

                  {/* Subtle Bottom Accent Bar */}
                  <div className="mt-6 h-[2px] w-10 bg-transparent transition-all duration-300 group-hover:w-16 group-hover:bg-[#ECC95B]" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Centered Carousel Pagination Dots matching Reference Image 1 */}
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
                    ? "h-3 w-3 bg-[#2F462F] ring-2 ring-white/40"
                    : "h-2 w-2 bg-[#2F462F]/35 hover:bg-[#2F462F]/65"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
