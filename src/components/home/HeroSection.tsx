"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  RefreshCw,
} from "lucide-react";
import {
  apiService,
  resolveMediaUrl,
  type CompletedProjectListItem,
} from "@/services/apiService";

const FALLBACK_PROJECT_IMAGE = "/images/solutions/landscape.jpg";

function isDynamicMedia(src: string): boolean {
  return (
    src.startsWith("/uploads/") ||
    src.startsWith("http://") ||
    src.startsWith("https://")
  );
}

export function HeroSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activePage, setActivePage] = useState(0);
  const [projectsReloadTick, setProjectsReloadTick] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [projectsState, setProjectsState] = useState<{
    tick: number;
    items: CompletedProjectListItem[];
    error: string | null;
  } | null>(null);

  useEffect(() => {
    let active = true;

    apiService
      .getCompletedProjects(1, 30)
      .then(({ items }) => {
        if (!active) return;
        setProjectsState({
          tick: projectsReloadTick,
          items,
          error: null,
        });
      })
      .catch((error) => {
        if (!active) return;
        setProjectsState({
          tick: projectsReloadTick,
          items: [],
          error:
            error instanceof Error
              ? error.message
              : "Unable to load completed projects.",
        });
      });

    return () => {
      active = false;
    };
  }, [projectsReloadTick]);

  const isLoadingProjects =
    projectsState === null || projectsState.tick !== projectsReloadTick;
  const completedProjects = useMemo(
    () => (projectsState?.items ? projectsState.items : []),
    [projectsState]
  );
  const projectsError = projectsState?.error ?? null;

  const markImageFailed = (src: string) => {
    if (src === FALLBACK_PROJECT_IMAGE) return;
    setFailedImages((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const totalPages = Math.max(1, Math.ceil(completedProjects.length / 5));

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
      {/* Full-Bleed Panoramic Hero matching Reference UI */}
      <div className="relative flex min-h-[580px] flex-col justify-end overflow-hidden bg-[#0F172A] text-white sm:min-h-[650px] lg:min-h-[720px]">
        {/* Full-Bleed Background Photo (public/hero.jpeg) */}
        <Image
          src="/hero.jpeg"
          alt="Center-pivot agricultural irrigation spraying across green fields at golden hour"
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Subtle Top Sky & Bottom Crop Contrast Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(15,23,42,0.18) 0%, rgba(15,23,42,0.08) 42%, rgba(15,23,42,0.72) 82%, rgba(15,23,42,0.88) 100%)",
          }}
        />

        {/* Oversized Upper-Horizon Brand Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[14%] z-10 flex select-none justify-center overflow-hidden px-2 sm:top-[12%]"
        >
          <span className="whitespace-nowrap bg-gradient-to-b from-white via-white/95 to-white/25 bg-clip-text font-heading text-[clamp(2.2rem,9.2vw,8.4rem)] font-black uppercase leading-none tracking-[-0.02em] text-transparent">
            DESIGN IRRIGATION
          </span>
        </div>

        {/* Bottom Two-Column Editorial Overlay */}
        <div className="relative z-20 mx-auto w-full max-w-7xl px-4 pb-12 pt-52 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Bottom-Left Pure White Display Headline */}
            <div className="lg:col-span-6">
              <h1 className="font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                Smart Irrigation.
                <span className="block">Sustainable Future.</span>
              </h1>
            </div>

            {/* Bottom-Right Supporting Copy & Single Pill CTA */}
            <div className="lg:col-span-6 lg:pl-10">
              <p className="max-w-md text-sm leading-relaxed text-white/90 sm:text-[15px]">
                Delivering innovative irrigation solutions for agriculture,
                landscapes, and efficient water management across South India.
              </p>

              <div className="mt-6">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-xs font-bold text-[#0F172A] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#CBE3F2]"
                >
                  Explore Our Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Completed Projects — Circular Cards Carousel */}
      <div className="border-b border-[#CBE3F2] bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
            <div>
              <h2 className="font-heading text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                Our Completed Projects
              </h2>
              <p className="mt-1 text-sm text-[#0F172A]">
                Selected turnkey irrigation installations across South India.
              </p>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-md border border-[#CBE3F2] bg-[#F2F7FA] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0F172A] transition-colors hover:border-[#0076B6] hover:bg-[#0076B6] hover:text-white"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {isLoadingProjects ? (
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
              {Array.from({ length: 5 }).map((_, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className="h-36 w-36 animate-pulse rounded-full bg-[#F2F7FA]" />
                  <div className="mt-4 h-4 w-28 animate-pulse rounded bg-[#F2F7FA]" />
                </div>
              ))}
            </div>
          ) : projectsError ? (
            <div className="rounded-xl border border-[#CBE3F2] bg-[#F2F7FA] p-8 text-center">
              <AlertCircle className="mx-auto h-8 w-8 text-[#0076B6]" />
              <p className="mt-2 text-sm text-[#0F172A]/80">{projectsError}</p>
              <button
                type="button"
                onClick={() => setProjectsReloadTick((t) => t + 1)}
                className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#0076B6] px-5 py-2 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#26619C]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Retry</span>
              </button>
            </div>
          ) : completedProjects.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#0F172A]/75">
              No completed projects available right now.
            </p>
          ) : (
            <div className="relative px-2 sm:px-10">
              {totalPages > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => scrollToPage(activePage - 1)}
                    disabled={activePage === 0}
                    aria-label="Previous completed projects"
                    className="hidden sm:flex absolute left-0 top-1/2 z-10 h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#CBE3F2] bg-[#F2F7FA] text-[#0F172A] shadow-xs transition-all hover:border-[#26619C] hover:bg-[#26619C] hover:text-white disabled:opacity-45"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToPage(activePage + 1)}
                    disabled={activePage >= totalPages - 1}
                    aria-label="Next completed projects"
                    className="hidden sm:flex absolute right-0 top-1/2 z-10 h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#CBE3F2] bg-[#F2F7FA] text-[#0F172A] shadow-xs transition-all hover:border-[#26619C] hover:bg-[#26619C] hover:text-white disabled:opacity-45"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              <div
                ref={trackRef}
                onScroll={handleScroll}
                className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {completedProjects.map((project) => {
                  const rawThumb = project.thumbnailimage
                    ? resolveMediaUrl(project.thumbnailimage)
                    : FALLBACK_PROJECT_IMAGE;
                  const safeThumb = failedImages[rawThumb]
                    ? FALLBACK_PROJECT_IMAGE
                    : rawThumb;

                  return (
                    <Link
                      key={project.id}
                      href={`/projects/${project.id}`}
                      className="group flex w-[76%] shrink-0 snap-start flex-col items-center px-2 py-2 text-center sm:w-[calc(33.333%-1rem)] lg:w-[calc(20%-1.2rem)]"
                    >
                      <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-[#F2F7FA] bg-[#F2F7FA] shadow-sm transition-transform duration-300 group-hover:scale-105">
                        <Image
                          src={safeThumb}
                          alt={project.projectname}
                          fill
                          unoptimized={isDynamicMedia(safeThumb)}
                          onError={() => markImageFailed(rawThumb)}
                          sizes="144px"
                          className="object-cover object-center"
                        />
                      </div>

                      <h3 className="mt-5 font-heading text-sm font-bold uppercase leading-snug tracking-wide text-[#0F172A] line-clamp-2 transition-colors group-hover:text-[#0076B6] sm:text-[15px]">
                        {project.projectname}
                      </h3>
                      <p className="mt-2 inline-flex items-center justify-center gap-1 text-xs font-medium text-[#0F172A]">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0076B6]" />
                        <span>{project.location}</span>
                      </p>
                    </Link>
                  );
                })}
              </div>

              {totalPages > 1 && (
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
                        className={`h-1.5 rounded-full transition-all duration-200 ${
                          isActive
                            ? "w-7 bg-[#26619C]"
                            : "w-4 bg-[#CBE3F2] hover:bg-[#26619C]"
                        }`}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
