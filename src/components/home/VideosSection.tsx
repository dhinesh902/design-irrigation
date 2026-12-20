"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
} from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface VideoShortItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  summary: string;
  poster: string;
  videoUrl: string;
  solutionHref: string;
}

const shortVideos: VideoShortItem[] = [
  {
    id: "smart-sprinkler-automation",
    title: "Precision Sprinkler Coverage",
    category: "Smart Automation",
    duration: "0:48",
    summary:
      "Uniform large-area spray pattern and automated valve cycling engineered for commercial turf and agriculture.",
    poster: "/images/hero-irrigation.jpg",
    videoUrl:
      "https://videotourl.com/videos/1797745275384-8aecba29-3f1d-4ac5-a6e4-897189b4eba0.mp4",
    solutionHref: "/solutions#smart-irrigation-systems",
  },
  {
    id: "drip-root-zone-efficiency",
    title: "Root-Zone Drip Efficiency",
    category: "Drip Irrigation",
    duration: "0:55",
    summary:
      "Pressure-compensating dripline delivery with hydrocyclone and disc filtration for orchards and estates.",
    poster: "/images/solutions/drip.jpg",
    videoUrl:
      "https://videotourl.com/videos/1797745275384-8aecba29-3f1d-4ac5-a6e4-897189b4eba0.mp4",
    solutionHref: "/solutions#drip-irrigation",
  },
  {
    id: "campus-landscape-turnkey",
    title: "Campus Landscape Zones",
    category: "Landscape & Turf",
    duration: "1:05",
    summary:
      "Discreet pop-up rotors, rotary nozzles, and weather-synced scheduling built for zero overspray.",
    poster: "/images/solutions/landscape.jpg",
    videoUrl:
      "https://videotourl.com/videos/1797745275384-8aecba29-3f1d-4ac5-a6e4-897189b4eba0.mp4",
    solutionHref: "/solutions#landscape-irrigation",
  },
  {
    id: "agricultural-pump-filtration",
    title: "Filtration & Field Headworks",
    category: "Agriculture",
    duration: "0:52",
    summary:
      "High-capacity sand and disc filtration banks built for uninterrupted water flow across multi-acre plots.",
    poster: "/images/smart-irrigation.jpg",
    videoUrl:
      "https://videotourl.com/videos/1797745275384-8aecba29-3f1d-4ac5-a6e4-897189b4eba0.mp4",
    solutionHref: "/solutions#agricultural-irrigation",
  },
  {
    id: "sports-turf-rotors",
    title: "High-Throw Turf Sprinklers",
    category: "Sprinkler Systems",
    duration: "1:12",
    summary:
      "Matched-precipitation gear-driven rotors engineered for stadiums, parks, and expansive corporate lawns.",
    poster: "/images/solutions/sprinkler.jpg",
    videoUrl:
      "https://videotourl.com/videos/1797745275384-8aecba29-3f1d-4ac5-a6e4-897189b4eba0.mp4",
    solutionHref: "/solutions#sprinkler-irrigation",
  },
];

export function VideosSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoShortItem | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    const track = trackRef.current;
    if (!track) return;
    setCanScrollLeft(track.scrollLeft > 8);
    setCanScrollRight(
      track.scrollLeft + track.clientWidth < track.scrollWidth - 8
    );
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, []);

  useEffect(() => {
    if (!activeVideo) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveVideo(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeVideo]);

  const scrollByStep = (direction: "left" | "right") => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.max(track.clientWidth * 0.65, 240);
    track.scrollBy({
      left: direction === "right" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section className="border-b border-[#ECE8DA] bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 pb-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#2F462F]">
                <span className="h-[2px] w-7 bg-[#D6B13A]" />
                <span>Videos Short List</span>
              </div>
              <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#2F462F] sm:text-3xl">
                Irrigation Systems in Action
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5A6558] sm:text-base">
                Short clips highlighting automated sprinkler operation, root-zone
                drip networks, and turnkey landscape execution.
              </p>
            </div>

            <Link
              href="/contact?subject=Field%20Demo%20Request"
              className="inline-flex items-center gap-2 rounded-md border border-[#E2DEC9] bg-[#FAF8F2] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#2F462F] transition-colors hover:border-[#ECC95B] hover:bg-[#ECC95B] hover:text-[#1D2D1B]"
            >
              <span>Request Live Demo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        {/* Vertical Reels / Shorts Style Horizontal Card Strip */}
        <div className="relative">
          {/* Left Circular Navigation Arrow */}
          {canScrollLeft && (
            <button
              type="button"
              onClick={() => scrollByStep("left")}
              aria-label="Scroll videos left"
              className="hidden sm:flex absolute left-2 top-1/2 z-20 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white shadow-md backdrop-blur-xs transition-all hover:bg-[#354E33] hover:text-[#ECC95B]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          {/* Right Circular Navigation Arrow matching Reference Image */}
          {canScrollRight && (
            <button
              type="button"
              onClick={() => scrollByStep("right")}
              aria-label="Scroll videos right"
              className="flex absolute right-2 top-1/2 z-20 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white shadow-md backdrop-blur-xs transition-all hover:bg-[#354E33] hover:text-[#ECC95B]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}

          <div
            ref={trackRef}
            onScroll={updateScrollState}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {shortVideos.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveVideo(video)}
                aria-label={`Play short video: ${video.title}`}
                className="group relative aspect-[9/16] w-[62%] shrink-0 snap-start overflow-hidden rounded-2xl bg-[#1D3520] text-left shadow-[0_8px_24px_rgba(29,45,27,0.12)] transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#637D3B] sm:w-[calc(33.333%-0.75rem)] lg:w-[calc(20%-0.8rem)]"
              >
                <Image
                  src={video.poster}
                  alt={video.title}
                  fill
                  sizes="(max-width: 640px) 62vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                {/* Subtle Edge-to-Edge Vignette for Text Legibility */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/80" />

                {/* Top Duration Pill */}
                <div className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs">
                  {video.duration}
                </div>

                {/* Centered Play Trigger */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/45 text-white ring-1 ring-white/45 backdrop-blur-xs transition-all duration-300 group-hover:scale-110 group-hover:bg-[#ECC95B] group-hover:text-[#1D2D1B] group-hover:ring-[#ECC95B]">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>
                </div>

                {/* Clean Overlaid Reel Caption Inside Bottom of Card */}
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="inline-block rounded-full bg-[#354E33]/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#ECC95B] backdrop-blur-xs">
                    {video.category}
                  </span>
                  <h3 className="mt-2 font-heading text-sm font-bold leading-snug text-white drop-shadow-xs line-clamp-2 sm:text-[15px]">
                    {video.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Redesigned Split Light-Olive Video Short Dialog */}
      {activeVideo && (() => {
        const activeIdx = shortVideos.findIndex((v) => v.id === activeVideo.id);
        const goRelative = (delta: number) => {
          const nextIdx =
            (activeIdx + delta + shortVideos.length) % shortVideos.length;
          setActiveVideo(shortVideos[nextIdx]);
        };

        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#101F12]/80 p-3 backdrop-blur-sm sm:p-6"
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-3xl border border-[#E6E2D5]/25 bg-white shadow-[0_30px_80px_rgba(0,0,0,0.45)] md:grid-cols-12 md:overflow-hidden"
            >
              {/* Left Theater Video Panel */}
              <div className="relative flex flex-col justify-between bg-[#132617] md:col-span-7">
                <div className="relative aspect-video w-full flex-1 bg-black md:aspect-auto md:min-h-[380px]">
                  <video
                    key={activeVideo.id}
                    src={activeVideo.videoUrl}
                    poster={activeVideo.poster}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full object-contain bg-black"
                  />
                </div>

                {/* Bottom Clip Switcher Bar inside Theater Frame */}
                <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#172B1A] px-4 py-3 text-xs text-white/85">
                  <button
                    type="button"
                    onClick={() => goRelative(-1)}
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 font-semibold text-white transition-colors hover:bg-[#ECC95B] hover:text-[#1D2D1B]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Prev</span>
                  </button>

                  <span className="font-heading text-[11px] font-bold uppercase tracking-widest text-[#ECC95B]">
                    Short {activeIdx + 1} of {shortVideos.length}
                  </span>

                  <button
                    type="button"
                    onClick={() => goRelative(1)}
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 font-semibold text-white transition-colors hover:bg-[#ECC95B] hover:text-[#1D2D1B]"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Right Light Cream Editorial Panel */}
              <div className="flex flex-col justify-between bg-[#FAF8F2] p-6 sm:p-7 md:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full bg-[#354E33] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#ECC95B]">
                      {activeVideo.category} • {activeVideo.duration}
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveVideo(null)}
                      aria-label="Close video player"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2DEC9] bg-white text-[#2F462F] shadow-xs transition-colors hover:border-[#354E33] hover:bg-[#354E33] hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-extrabold leading-snug text-[#2F462F]">
                    {activeVideo.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#5A6558]">
                    {activeVideo.summary}
                  </p>

                  {/* Short List Playlist Quick Jump */}
                  <div className="mt-6 border-t border-[#E6E2D5] pt-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5A6558]">
                      Up Next in Short List
                    </p>
                    <div className="mt-2.5 space-y-2">
                      {shortVideos.map((item, idx) => {
                        const isCurrent = item.id === activeVideo.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveVideo(item)}
                            className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                              isCurrent
                                ? "border-[#354E33] bg-[#354E33] font-bold text-white"
                                : "border-[#E6E2D5] bg-white font-medium text-[#2F462F] hover:border-[#637D3B] hover:bg-[#EFF6F0]"
                            }`}
                          >
                            <span className="truncate">
                              {idx + 1}. {item.title}
                            </span>
                            <span
                              className={`shrink-0 text-[10px] ${
                                isCurrent ? "text-[#ECC95B]" : "text-[#5A6558]"
                              }`}
                            >
                              {item.duration}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Bottom Action Links */}
                <div className="mt-6 flex flex-col gap-2.5 border-t border-[#E6E2D5] pt-5 sm:flex-row">
                  <Link
                    href={`/contact?subject=${encodeURIComponent(
                      `Video Enquiry: ${activeVideo.title}`
                    )}`}
                    onClick={() => setActiveVideo(null)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#ECC95B] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#1D2D1B] shadow-xs transition-colors hover:bg-[#F5D673]"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <Link
                    href={activeVideo.solutionHref}
                    onClick={() => setActiveVideo(null)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E2DEC9] bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#2F462F] transition-colors hover:border-[#354E33] hover:text-[#1D2D1B]"
                  >
                    <span>Solution</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
