"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Handshake,
  MapPin,
  RefreshCw,
} from "lucide-react";
import {
  apiService,
  resolveMediaUrl,
  type CompletedProjectListItem,
  type PaginationMeta,
} from "@/services/apiService";

const FALLBACK_PROJECT_IMAGE = "/images/solutions/landscape.jpg";

function isDynamicMedia(src: string): boolean {
  return (
    src.startsWith("/uploads/") ||
    src.startsWith("http://") ||
    src.startsWith("https://")
  );
}

export function ProjectsClient() {
  const [page, setPage] = useState(1);
  const [reloadTick, setReloadTick] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [fetchState, setFetchState] = useState<{
    page: number;
    tick: number;
    items: CompletedProjectListItem[];
    meta: PaginationMeta | null;
    error: string | null;
  } | null>(null);

  useEffect(() => {
    let active = true;

    apiService
      .getCompletedProjects(page, 30)
      .then(({ items, meta }) => {
        if (!active) return;
        setFetchState({ page, tick: reloadTick, items, meta, error: null });
      })
      .catch((error) => {
        if (!active) return;
        setFetchState({
          page,
          tick: reloadTick,
          items: [],
          meta: null,
          error:
            error instanceof Error
              ? error.message
              : "Unable to load completed projects.",
        });
      });

    return () => {
      active = false;
    };
  }, [page, reloadTick]);

  const isLoading =
    fetchState === null ||
    fetchState.page !== page ||
    fetchState.tick !== reloadTick;

  const projects = useMemo(
    () =>
      fetchState &&
      fetchState.page === page &&
      fetchState.tick === reloadTick
        ? fetchState.items
        : [],
    [fetchState, page, reloadTick]
  );

  const meta =
    fetchState &&
    fetchState.page === page &&
    fetchState.tick === reloadTick
      ? fetchState.meta
      : null;

  const error =
    fetchState &&
    fetchState.page === page &&
    fetchState.tick === reloadTick
      ? fetchState.error
      : null;

  const cityCount = useMemo(() => {
    const cities = new Set<string>();
    for (const p of projects) {
      const normalized = p.location.split(",")[0]?.trim() || p.location;
      if (normalized) cities.add(normalized);
    }
    return cities.size;
  }, [projects]);

  const markImageFailed = (src: string) => {
    if (src === FALLBACK_PROJECT_IMAGE) return;
    setFailedImages((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const totalItems = meta?.totalitems ?? projects.length;
  const totalPages = meta?.totalpages ?? 1;

  return (
    <div className="relative overflow-hidden bg-white">
      {/* Top 50/50 Primary & Photo Split Card */}
      <div className="border-b border-[#CBE3F2] bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col justify-center bg-[#26619C] px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="mx-auto w-full max-w-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#CBE3F2]">
                Our Projects
              </p>
              <h1 className="mt-4 font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                Our Completed Projects
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
                We are proud to have successfully completed prestigious
                irrigation projects executed across South India, delivering
                innovative irrigation solutions with excellence.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-white">
                <span className="rounded-full bg-[#0076B6] px-3.5 py-1.5">
                  {isLoading
                    ? "Loading..."
                    : `${totalItems} Completed Projects`}
                </span>
                {cityCount > 0 && (
                  <span className="rounded-full bg-white/15 px-3.5 py-1.5">
                    {cityCount} {cityCount === 1 ? "Location" : "Locations"}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="relative min-h-[260px] sm:min-h-[340px] lg:min-h-[400px]">
            <Image
              src="/images/solutions/landscape.jpg"
              alt="Completed irrigation projects across South India"
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Main Content Area: 5-Column Circular Photo Project Showcase */}
      <div className="relative z-30 mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        {isLoading ? (
          <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {Array.from({ length: 10 }).map((_, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="h-36 w-36 animate-pulse rounded-full bg-[#F2F7FA]" />
                <div className="mt-5 h-4 w-32 animate-pulse rounded bg-[#F2F7FA]" />
                <div className="mt-2 h-3 w-24 animate-pulse rounded bg-[#F2F7FA]" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-[#CBE3F2] bg-[#F2F7FA] p-10 text-center">
            <AlertCircle className="mx-auto h-10 w-10 text-[#0076B6]" />
            <h2 className="mt-4 font-heading text-xl font-bold text-[#0F172A]">
              Unable to Load Completed Projects
            </h2>
            <p className="mt-2 text-sm text-[#0F172A]/80">{error}</p>
            <button
              type="button"
              onClick={() => setReloadTick((t) => t + 1)}
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#0076B6] px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#26619C]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Retry</span>
            </button>
          </div>
        ) : projects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#CBE3F2] bg-[#F2F7FA] p-12 text-center">
            <h2 className="font-heading text-lg font-bold text-[#0F172A]">
              No completed projects found
            </h2>
            <p className="mt-2 text-sm text-[#0F172A]/75">
              Completed installations will appear here once published.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {projects.map((project) => {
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
                    className="group flex flex-col items-center text-center"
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

                    <h2 className="mt-5 font-heading text-sm font-bold uppercase leading-snug tracking-wide text-[#0F172A] line-clamp-2 transition-colors group-hover:text-[#0076B6] sm:text-[15px]">
                      {project.projectname}
                    </h2>
                    <p className="mt-2 inline-flex items-center justify-center gap-1 text-xs font-medium text-[#0F172A]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0076B6]" />
                      <span>{project.location}</span>
                    </p>
                  </Link>
                );
              })}
            </div>

            {totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#CBE3F2] bg-[#F2F7FA] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0F172A] transition-colors hover:border-[#0076B6] hover:text-[#0076B6] disabled:opacity-45"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                <span className="text-xs font-semibold text-[#0F172A]">
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#CBE3F2] bg-[#F2F7FA] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0F172A] transition-colors hover:border-[#0076B6] hover:text-[#0076B6] disabled:opacity-45"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </>
        )}

        {/* Bottom Brand Promise Strip */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-[#CBE3F2] pt-10 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#0076B6] bg-[#F2F7FA] text-[#0F172A] shadow-sm">
              <Handshake className="h-6 w-6" />
            </div>
            <div>
              <p className="font-heading text-xl font-bold text-[#0F172A]">
                Building a{" "}
                <span className="text-[#0F172A]">Greener Future</span>
              </p>
              <p className="text-sm text-[#0F172A]">
                Together, for sustainable growth.
              </p>
            </div>
          </div>

          <Link
            href="/contact?subject=New%20Irrigation%20Project"
            className="inline-flex items-center gap-2.5 rounded-md bg-[#0076B6] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.15em] text-white shadow-sm transition-colors hover:bg-[#26619C]"
          >
            <span>Start Your Project With Us</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Bottom Wave Accent */}
      <div className="pointer-events-none relative h-16 w-full overflow-hidden">
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          <path
            d="M0,75 C320,95 650,35 980,55 C1190,68 1330,22 1440,8 L1440,100 L0,100 Z"
            fill="url(#projectsBottomWave)"
          />
          <defs>
            <linearGradient
              id="projectsBottomWave"
              x1="0"
              y1="0"
              x2="1"
              y2="0"
            >
              <stop offset="0%" stopColor="#0076B6" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#0076B6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#26619C" stopOpacity="0.95" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
