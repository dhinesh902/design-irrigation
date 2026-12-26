"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Expand,
  RefreshCw,
  X,
} from "lucide-react";
import {
  apiService,
  resolveMediaUrl,
  type PaginationMeta,
  type WebsiteGalleryItem,
} from "@/services/apiService";

const FALLBACK_GALLERY_IMAGE = "/images/solutions/landscape.jpg";

function isDynamicMedia(src: string): boolean {
  return (
    src.startsWith("/uploads/") ||
    src.startsWith("http://") ||
    src.startsWith("https://")
  );
}

function formatDateLabel(raw?: string): string {
  if (!raw) return "";
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getMosaicSpanClass(index: number): string {
  const pos = index % 6;
  if (pos === 0 || pos === 1 || pos === 2) return "lg:col-span-4";
  if (pos === 4) return "sm:col-span-2 lg:col-span-6";
  return "lg:col-span-3";
}

export function GalleryClient() {
  const [page, setPage] = useState(1);
  const [reloadTick, setReloadTick] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [fetchState, setFetchState] = useState<{
    page: number;
    tick: number;
    items: WebsiteGalleryItem[];
    meta: PaginationMeta | null;
    error: string | null;
  } | null>(null);

  useEffect(() => {
    let active = true;

    apiService
      .getWebsiteGallery(page, 20)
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
              : "Unable to load gallery items.",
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

  const items = useMemo(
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

  useEffect(() => {
    if (lightboxIndex === null || items.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((i) =>
          i === null ? null : (i + 1) % items.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, items.length]);

  const markImageFailed = (src: string) => {
    if (src === FALLBACK_GALLERY_IMAGE) return;
    setFailedImages((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const resolveSafeImage = (rawPath?: string) => {
    const resolved = rawPath
      ? resolveMediaUrl(rawPath)
      : FALLBACK_GALLERY_IMAGE;
    return failedImages[resolved] ? FALLBACK_GALLERY_IMAGE : resolved;
  };

  const totalItems = meta?.totalitems ?? items.length;
  const totalPages = meta?.totalpages ?? 1;

  return (
    <div className="bg-white text-[#0F172A]">
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Centered Minimal Header matching Reference Image */}
        <div className="mx-auto max-w-xl pb-10 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0076B6]">
            Design Irrigation
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Gallery
          </h1>
          <p className="mt-2 text-xs text-[#0F172A]/65 sm:text-sm">
            Site installations, commissioning runs, and landscape showcases
            {!isLoading && totalItems > 0 ? ` (${totalItems} photos)` : ""}
          </p>
        </div>

        {/* Loading / Error / Empty / Asymmetric Mosaic Photo Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-12">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className={getMosaicSpanClass(idx)}>
                <div className="h-60 animate-pulse bg-[#F2F7FA] sm:h-64 lg:h-[260px]" />
                <div className="mt-3 h-4 w-32 animate-pulse rounded bg-[#F2F7FA]" />
                <div className="mt-1.5 h-3 w-24 animate-pulse rounded bg-[#F2F7FA]" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-xl border border-[#CBE3F2] bg-[#F2F7FA] p-10 text-center">
            <AlertCircle className="mx-auto h-10 w-10 text-[#0076B6]" />
            <h2 className="mt-4 font-heading text-xl font-bold text-[#0F172A]">
              Unable to Load Gallery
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
        ) : items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#CBE3F2] bg-[#F2F7FA] p-12 text-center">
            <h2 className="font-heading text-lg font-bold text-[#0F172A]">
              No gallery items available yet
            </h2>
            <p className="mt-2 text-sm text-[#0F172A]/75">
              Site photographs will appear here once published.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-12">
              {items.map((item, idx) => {
                const rawResolved = item.image
                  ? resolveMediaUrl(item.image)
                  : FALLBACK_GALLERY_IMAGE;
                const safeSrc = failedImages[rawResolved]
                  ? FALLBACK_GALLERY_IMAGE
                  : rawResolved;
                const subtitle =
                  item.shortdescription || formatDateLabel(item.createdat);
                const spanClass = getMosaicSpanClass(idx);

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className={`group flex flex-col text-left focus:outline-none ${spanClass}`}
                  >
                    <div className="relative h-60 w-full overflow-hidden bg-[#F2F7FA] sm:h-64 lg:h-[260px]">
                      <Image
                        src={safeSrc}
                        alt={item.title}
                        fill
                        unoptimized={isDynamicMedia(safeSrc)}
                        onError={() => markImageFailed(rawResolved)}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#0F172A]/70 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <h2 className="mt-3 font-heading text-sm font-bold leading-snug text-[#0F172A] transition-colors group-hover:text-[#0076B6]">
                      {item.title}
                    </h2>
                    {subtitle && (
                      <p className="mt-0.5 line-clamp-1 text-xs text-[#0F172A]/60">
                        {subtitle}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-3 border-t border-[#CBE3F2]/70 pt-8">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#CBE3F2] bg-[#F2F7FA] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0F172A] transition-colors hover:border-[#0076B6] disabled:opacity-45"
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
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#CBE3F2] bg-[#F2F7FA] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0F172A] transition-colors hover:border-[#0076B6] disabled:opacity-45"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && items[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={items[lightboxIndex].title}
          className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#0F172A]/95 p-4 text-white sm:p-8"
        >
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
            <div>
              <h2 className="font-heading text-xl font-extrabold sm:text-2xl">
                {items[lightboxIndex].title}
              </h2>
              {items[lightboxIndex].shortdescription && (
                <p className="mt-1 text-xs text-white/80 sm:text-sm">
                  {items[lightboxIndex].shortdescription}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery lightbox"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#0076B6] text-white transition-colors hover:bg-white hover:text-[#0F172A]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center">
            {items.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((i) =>
                    i === null ? null : (i - 1 + items.length) % items.length
                  )
                }
                aria-label="Previous gallery image"
                className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#26619C]/85 text-white transition-colors hover:bg-[#0076B6]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <div className="relative h-full min-h-[280px] max-h-[60vh] w-full overflow-hidden rounded-xl border border-white/20 bg-[#1B4B7A]">
              <Image
                src={resolveSafeImage(items[lightboxIndex].image)}
                alt={items[lightboxIndex].title}
                fill
                unoptimized={isDynamicMedia(
                  resolveSafeImage(items[lightboxIndex].image)
                )}
                sizes="1024px"
                className="object-contain"
              />
            </div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((i) =>
                    i === null ? null : (i + 1) % items.length
                  )
                }
                aria-label="Next gallery image"
                className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#26619C]/85 text-white transition-colors hover:bg-[#0076B6]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {items.length > 1 && (
            <div className="mx-auto flex w-full max-w-4xl items-center justify-center gap-2.5 overflow-x-auto pb-1">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View ${item.title}`}
                  className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-all ${
                    idx === lightboxIndex
                      ? "border-white ring-2 ring-[#0076B6]"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={resolveSafeImage(item.image)}
                    alt={item.title}
                    fill
                    unoptimized={isDynamicMedia(resolveSafeImage(item.image))}
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
