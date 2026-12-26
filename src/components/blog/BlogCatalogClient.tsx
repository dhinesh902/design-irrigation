"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
} from "lucide-react";
import {
  apiService,
  resolveMediaUrl,
  type PaginationMeta,
  type WebsiteBlogListItem,
} from "@/services/apiService";

const FALLBACK_BLOG_IMAGE = "/images/resource-guide.jpg";

function isDynamicMedia(src: string): boolean {
  return (
    src.startsWith("/uploads/") ||
    src.startsWith("http://") ||
    src.startsWith("https://")
  );
}

function formatPublishedDate(raw?: string): string {
  if (!raw) return "Engineering Journal";
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return "Engineering Journal";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function BlogCatalogClient() {
  const [page, setPage] = useState(1);
  const [reloadTick, setReloadTick] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [fetchState, setFetchState] = useState<{
    page: number;
    tick: number;
    items: WebsiteBlogListItem[];
    meta: PaginationMeta | null;
    error: string | null;
  } | null>(null);

  useEffect(() => {
    let active = true;

    apiService
      .getWebsiteBlogs(page, 20)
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
              : "Unable to load blog articles.",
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

  const blogs = useMemo(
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

  const markImageFailed = (src: string) => {
    if (src === FALLBACK_BLOG_IMAGE) return;
    setFailedImages((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const resolveSafeImage = (rawPath?: string) => {
    const resolved = rawPath
      ? resolveMediaUrl(rawPath)
      : FALLBACK_BLOG_IMAGE;
    return failedImages[resolved] ? FALLBACK_BLOG_IMAGE : resolved;
  };

  const featuredBlog = blogs[0];
  const gridBlogs = blogs.slice(1);
  const totalPages = meta?.totalpages ?? 1;

  return (
    <div className="bg-white text-[#0F172A]">
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#CBE3F2]/70 pb-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0076B6]">
              Design Irrigation Journal
            </p>
            <h1 className="mt-1 font-heading text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
              Articles &amp; Field Guides
            </h1>
          </div>

          {!isLoading && meta?.totalitems !== undefined && (
            <span className="rounded-md bg-[#F2F7FA] px-3.5 py-1.5 text-xs font-semibold text-[#26619C]">
              {meta.totalitems} {meta.totalitems === 1 ? "Article" : "Articles"}
            </span>
          )}
        </div>

        {isLoading ? (
          <div className="space-y-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="aspect-[16/10] animate-pulse rounded-2xl bg-[#F2F7FA] lg:col-span-6" />
              <div className="space-y-4 lg:col-span-6">
                <div className="h-5 w-40 animate-pulse rounded bg-[#F2F7FA]" />
                <div className="h-10 w-3/4 animate-pulse rounded bg-[#F2F7FA]" />
                <div className="h-20 w-full animate-pulse rounded bg-[#F2F7FA]" />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-72 animate-pulse rounded-2xl bg-[#F2F7FA]"
                />
              ))}
            </div>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-[#CBE3F2] bg-[#F2F7FA] p-10 text-center">
            <AlertCircle className="mx-auto h-10 w-10 text-[#0076B6]" />
            <h2 className="mt-4 font-heading text-xl font-bold text-[#0F172A]">
              Unable to Load Blogs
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
        ) : blogs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#CBE3F2] bg-[#F2F7FA] p-12 text-center">
            <h2 className="font-heading text-lg font-bold text-[#0F172A]">
              No blog articles published yet
            </h2>
            <p className="mt-2 text-sm text-[#0F172A]/75">
              Articles from Design Irrigation will appear here once published.
            </p>
          </div>
        ) : (
          <>
            {/* Top Featured Article */}
            {featuredBlog && (
              <Link
                href={`/blog/${featuredBlog.id}`}
                className="group grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-6">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F2F7FA] shadow-xs">
                    <Image
                      src={resolveSafeImage(featuredBlog.thumnailimage)}
                      alt={featuredBlog.title}
                      fill
                      preload
                      unoptimized={isDynamicMedia(
                        resolveSafeImage(featuredBlog.thumnailimage)
                      )}
                      onError={() =>
                        markImageFailed(
                          resolveMediaUrl(featuredBlog.thumnailimage)
                        )
                      }
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="rounded bg-[#CBE3F2]/60 px-2.5 py-1 font-semibold text-[#0076B6]">
                      Featured
                    </span>
                    <span className="rounded bg-[#F2F7FA] px-2.5 py-1 font-semibold text-[#26619C]">
                      Engineering Guide
                    </span>
                    <span className="ml-1 text-[#0F172A]/60">
                      {formatPublishedDate(featuredBlog.publishedat)}
                    </span>
                  </div>

                  <h2 className="mt-4 font-heading text-2xl font-extrabold leading-[1.2] tracking-tight text-[#0F172A] transition-colors group-hover:text-[#0076B6] sm:text-3xl lg:text-[2.15rem]">
                    {featuredBlog.title}
                  </h2>

                  {featuredBlog.shortdescription && (
                    <p className="mt-4 text-sm leading-relaxed text-[#0F172A]/75">
                      {featuredBlog.shortdescription}
                    </p>
                  )}

                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] transition-colors group-hover:text-[#0076B6]">
                    <span>Read Article</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            )}

            {/* Bottom 3-Column Card Grid */}
            {gridBlogs.length > 0 && (
              <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {gridBlogs.map((post) => {
                  const safeThumb = resolveSafeImage(post.thumnailimage);
                  const dateLabel = formatPublishedDate(post.publishedat);

                  return (
                    <Link
                      key={post.id}
                      href={`/blog/${post.id}`}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#CBE3F2]/75 bg-white shadow-[0_6px_24px_rgba(38,97,156,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#0076B6]/50 hover:shadow-[0_14px_34px_rgba(38,97,156,0.1)]"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2F7FA]">
                        <Image
                          src={safeThumb}
                          alt={post.title}
                          fill
                          unoptimized={isDynamicMedia(safeThumb)}
                          onError={() =>
                            markImageFailed(
                              resolveMediaUrl(post.thumnailimage)
                            )
                          }
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-[10px]">
                            <span className="rounded bg-[#CBE3F2]/60 px-2 py-0.5 font-semibold text-[#0076B6]">
                              Irrigation
                            </span>
                            <span className="rounded bg-[#F2F7FA] px-2 py-0.5 font-semibold text-[#26619C]">
                              Article
                            </span>
                          </div>

                          <h3 className="mt-3 font-heading text-base font-bold leading-snug text-[#0F172A] line-clamp-2 transition-colors group-hover:text-[#0076B6]">
                            {post.title}
                          </h3>

                          {post.shortdescription && (
                            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#0F172A]/70">
                              {post.shortdescription}
                            </p>
                          )}
                        </div>

                        <div className="mt-5 flex items-center gap-2.5 pt-2">
                          <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full border border-[#CBE3F2] bg-[#F2F7FA]">
                            <Image
                              src="/di-logo.png"
                              alt="Design Irrigation"
                              fill
                              sizes="28px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 leading-tight">
                            <p className="truncate text-[11px] font-bold text-[#0F172A]">
                              Design Irrigation
                            </p>
                            <p className="truncate text-[10px] text-[#0F172A]/60">
                              {dateLabel}
                            </p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-3">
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
    </div>
  );
}
