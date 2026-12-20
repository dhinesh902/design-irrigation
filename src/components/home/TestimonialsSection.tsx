"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Quote,
  Star,
} from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface TestimonialItem {
  id: string;
  quote: string;
  role: string;
  sector: string;
  location: string;
  initials: string;
  rating: number;
}

const testimonials: TestimonialItem[] = [
  {
    id: "it-campus-coimbatore",
    quote:
      "Design Irrigation planned and commissioned our campus landscape network with zoned rotary sprinklers and automated timers. Lawn uniformity improved dramatically while our daily water usage dropped.",
    role: "Facility & Grounds Management",
    sector: "IT & Corporate Campus",
    location: "Coimbatore, Tamil Nadu",
    initials: "FC",
    rating: 5,
  },
  {
    id: "textile-mill-erode",
    quote:
      "Their engineering team handled everything from pump sizing and filtration headworks to clean field trenching. The Rain Bird automated valves run reliably round the clock with minimal supervision.",
    role: "Plant Utilities & Civil Team",
    sector: "Textiles & Apparel",
    location: "Erode, Tamil Nadu",
    initials: "PU",
    rating: 5,
  },
  {
    id: "educational-trust-namakkal",
    quote:
      "Covering large campus grounds and sports lawns evenly used to require heavy manual effort. Since switching to their automated sprinkler layout, scheduling is effortless and every zone stays healthy.",
    role: "Campus Estate Administration",
    sector: "Educational Institution",
    location: "Namakkal, Tamil Nadu",
    initials: "CE",
    rating: 5,
  },
  {
    id: "agricultural-estate-salem",
    quote:
      "Their pressure-compensating inline driplines delivered consistent moisture even across sloped orchard blocks. Responsive after-sales support and clear hydraulic design made all the difference.",
    role: "Estate & Orchard Operations",
    sector: "Residences & Estates",
    location: "Salem, Tamil Nadu",
    initials: "EO",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index: number) => {
    const clamped = Math.max(0, Math.min(index, testimonials.length - 1));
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
    <section className="border-t border-b border-[#ECE8DA] bg-[#FAF8F2] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 pb-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#2F462F]">
                <span className="h-[2px] w-7 bg-[#D6B13A]" />
                <span>Client Testimonials</span>
              </div>
              <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#2F462F] sm:text-3xl">
                Trusted Across South India
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5A6558] sm:text-base">
                Feedback from corporate campuses, textile plants, educational
                institutions, and estates running our turnkey irrigation systems.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollToCard(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous testimonial"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2DEC9] bg-white text-[#2F462F] shadow-xs transition-all hover:border-[#2F462F] hover:bg-[#2F462F] hover:text-[#ECC95B] disabled:pointer-events-none disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToCard(activeIndex + 1)}
                  disabled={activeIndex >= testimonials.length - 1}
                  aria-label="Next testimonial"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2DEC9] bg-white text-[#2F462F] shadow-xs transition-all hover:border-[#2F462F] hover:bg-[#2F462F] hover:text-[#ECC95B] disabled:pointer-events-none disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-md border border-[#E2DEC9] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#2F462F] transition-colors hover:border-[#ECC95B] hover:bg-[#ECC95B] hover:text-[#1D2D1B]"
              >
                <span>Our Projects</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Scroll-Snap Cards */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="group flex w-[88%] shrink-0 snap-start flex-col justify-between rounded-xl border border-[#E6E2D5] border-t-[3px] border-t-[#ECC95B] bg-white p-7 shadow-[0_10px_28px_rgba(29,45,27,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-t-[#354E33] hover:shadow-[0_18px_36px_rgba(29,45,27,0.12)] sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <div>
                {/* Top Rating + Sector Pill + Quote Icon */}
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#ECC95B] text-[#E5BD42]"
                      />
                    ))}
                  </div>
                  <Quote
                    className="h-6 w-6 text-[#354E33]/20 transition-colors duration-300 group-hover:text-[#354E33]/40"
                    aria-hidden="true"
                  />
                </div>

                <span className="mt-4 inline-block rounded-full bg-[#FAF8F2] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#354E33]">
                  {item.sector}
                </span>

                <p className="mt-4 text-sm leading-relaxed text-[#374151]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Client Role & Location */}
              <div className="mt-6 flex items-center gap-3.5 border-t border-[#ECE8DA] pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#354E33] font-heading text-xs font-extrabold tracking-wider text-[#ECC95B]">
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-heading text-sm font-bold text-[#1D2D1B]">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-[#5A6558]">
                    <MapPin className="h-3 w-3 shrink-0 text-[#637D3B]" />
                    <span className="truncate">{item.location}</span>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Pagination Dots */}
        <div
          className="mt-5 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Testimonials slides"
        >
          {testimonials.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View testimonial ${idx + 1}`}
                onClick={() => scrollToCard(idx)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  isActive
                    ? "w-7 bg-[#354E33]"
                    : "w-2 bg-[#354E33]/25 hover:bg-[#354E33]/55"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
