"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { projects } from "@/data/projects";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const previewProjects = projects.slice(0, 10);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activePage, setActivePage] = useState(0);

  const totalPages = 2;

  const scrollToPage = (pageIndex: number) => {
    const clamped = Math.max(0, Math.min(pageIndex, totalPages - 1));
    setActivePage(clamped);
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({
      left: clamped * track.clientWidth,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const page = Math.round(track.scrollLeft / track.clientWidth);
    if (page !== activePage && page >= 0 && page < totalPages) {
      setActivePage(page);
    }
  };

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Full-Bleed Edge-to-Edge Video Hero Banner */}
      <div className="relative flex min-h-[540px] items-center overflow-hidden bg-[#132617] sm:min-h-[600px] lg:min-h-[640px]">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        >
          <source
            src="https://videotourl.com/videos/1797745275384-8aecba29-3f1d-4ac5-a6e4-897189b4eba0.mp4"
            type="video/mp4"
          />
        </video>

        {/* Warm Olive-Dark Gradient Overlay for Crisp White Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#132617]/75 via-[#1D3520]/45 to-[#132617]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#132617]/40 via-transparent to-[#132617]/15" />

        {/* Hero Content */}
        <div className="relative z-20 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-block border-b border-white/75 pb-2 text-xs font-semibold uppercase tracking-[0.22em] text-white sm:text-sm"
            >
              Smart Irrigation Solutions
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-6 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[4rem] leading-[1.08] drop-shadow-sm"
            >
              Smart Irrigation. Sustainable Future.
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg"
            >
              Delivering innovative irrigation solutions for agriculture,
              landscapes, and efficient water management.
            </motion.p>

            {/* Primary Warm Harvest Gold CTA Button + Hand-Drawn Curved Gold Arrow */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <div className="relative inline-flex items-center">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center rounded-md bg-[#ECC95B] px-9 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#1D2D1B] shadow-[0_12px_30px_rgba(0,0,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5D673]"
                >
                  Explore Our Products
                </Link>

                {/* Signature Curved Gold Arrow pointing from upper-right to the CTA button */}
                <svg
                  viewBox="0 0 120 76"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none ml-3 -mt-6 hidden h-16 w-28 text-[#ECC95B] sm:block"
                >
                  <path
                    d="M110,8 C94,44 58,60 12,60"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M25,50 L10,60 L25,69"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <Link
                href="/contact?subject=Free%20Consultation"
                className="inline-flex items-center gap-2 rounded-md border border-white/55 bg-white/10 px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white backdrop-blur-xs transition-all duration-200 hover:bg-white hover:text-[#1D2D1B]"
              >
                <span>Get a Free Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Our Completed Projects — Arch Cards Carousel matching Reference Image 2 */}
      <div className="border-b border-[#ECE8DA] bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
            <div>
              <h2 className="font-heading text-2xl font-extrabold text-[#2F462F] sm:text-3xl">
                Our Completed Projects
              </h2>
              <p className="mt-1 text-sm text-[#5A6558]">
                Selected turnkey irrigation installations across South India.
              </p>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-md border border-[#E2DEC9] bg-[#FAF8F2] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#2F462F] transition-colors hover:border-[#ECC95B] hover:bg-[#ECC95B] hover:text-[#1D2D1B]"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="relative px-2 sm:px-10">
            {/* Left Circular Arrow */}
            <button
              type="button"
              onClick={() => scrollToPage(activePage - 1)}
              disabled={activePage === 0}
              aria-label="Previous completed projects"
              className="hidden sm:flex absolute left-0 top-1/2 z-10 h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E2DEC9] bg-[#FAF8F2] text-[#2F462F] shadow-xs transition-all hover:border-[#354E33] hover:bg-[#354E33] hover:text-[#ECC95B] disabled:opacity-45"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Right Circular Arrow */}
            <button
              type="button"
              onClick={() => scrollToPage(activePage + 1)}
              disabled={activePage >= totalPages - 1}
              aria-label="Next completed projects"
              className="hidden sm:flex absolute right-0 top-1/2 z-10 h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E2DEC9] bg-[#FAF8F2] text-[#2F462F] shadow-xs transition-all hover:border-[#354E33] hover:bg-[#354E33] hover:text-[#ECC95B] disabled:opacity-45"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Slidable Circular Photo Cards Track matching Reference Style */}
            <div
              ref={trackRef}
              onScroll={handleScroll}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {previewProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group flex w-[76%] shrink-0 snap-start flex-col items-center px-2 py-2 text-center sm:w-[calc(33.333%-1rem)] lg:w-[calc(20%-1.2rem)]"
                >
                  {/* Clean Circular Project Image */}
                  <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-[#FAF8F2] bg-[#FAF8F2] shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      sizes="144px"
                      className="object-cover object-center"
                    />
                  </div>

                  {/* Centered Uppercase Project Name + Location Name */}
                  <h3 className="mt-5 font-heading text-sm font-bold uppercase leading-snug tracking-wide text-[#2F462F] line-clamp-2 transition-colors group-hover:text-[#637D3B] sm:text-[15px]">
                    {project.name}
                  </h3>
                  <p className="mt-2 inline-flex items-center justify-center gap-1 text-xs font-medium text-[#5A6558]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#637D3B]" />
                    <span>
                      {project.location}
                      {project.year ? ` • ${project.year}` : ""}
                    </span>
                  </p>
                </Link>
              ))}
            </div>

            {/* Bottom Pill Pagination Indicators */}
            <div
              className="mt-5 flex items-center justify-center gap-2"
              role="tablist"
              aria-label="Completed projects pages"
            >
              {Array.from({ length: totalPages }).map((_, idx) => {
                const isActive = idx === activePage;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Projects slide ${idx + 1}`}
                    onClick={() => scrollToPage(idx)}
                    className={`h-1.5 rounded-full transition-all duration-200 ${isActive
                      ? "w-7 bg-[#354E33]"
                      : "w-4 bg-[#D6D2C4] hover:bg-[#637D3B]"
                      }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
