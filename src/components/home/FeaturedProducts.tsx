"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowRight, RefreshCw } from "lucide-react";
import { solutions } from "@/data/solutions";
import {
  apiService,
  resolveMediaUrl,
  type CategoryItem,
} from "@/services/apiService";

const FALLBACK_CATEGORY_IMAGE = "/images/products/sprinklers.jpg";

function isDynamicMedia(src: string): boolean {
  return (
    src.startsWith("/uploads/") ||
    src.startsWith("http://") ||
    src.startsWith("https://")
  );
}

export function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState<"products" | "solutions">(
    "products"
  );
  const [reloadTick, setReloadTick] = useState(0);
  const [fetchState, setFetchState] = useState<{
    tick: number;
    categories: CategoryItem[];
    error: string | null;
  } | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;

    apiService
      .getAllCategories("active")
      .then((data) => {
        if (!active) return;
        const activeCategories = data.filter(
          (cat) => !cat.status || cat.status.toLowerCase() === "active"
        );
        setFetchState({
          tick: reloadTick,
          categories: activeCategories,
          error: null,
        });
      })
      .catch((error) => {
        if (!active) return;
        setFetchState({
          tick: reloadTick,
          categories: [],
          error:
            error instanceof Error
              ? error.message
              : "Unable to load product categories.",
        });
      });

    return () => {
      active = false;
    };
  }, [reloadTick]);

  const isLoadingCategories =
    fetchState === null || fetchState.tick !== reloadTick;
  const categories = fetchState?.categories ?? [];
  const categoriesError = fetchState?.error ?? null;

  const markImageFailed = (src: string) => {
    if (src === FALLBACK_CATEGORY_IMAGE) return;
    setFailedImages((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Split Tab Bar (PRODUCTS | SOLUTIONS) */}
        <div
          role="tablist"
          aria-label="Browse Products and Solutions"
          className="grid grid-cols-2 border-b-2 border-[#26619C]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "products"}
            onClick={() => setActiveTab("products")}
            className={`relative py-4 text-center font-heading text-xs font-semibold uppercase tracking-[0.18em] transition-colors sm:text-sm ${
              activeTab === "products"
                ? "bg-[#26619C] text-white"
                : "bg-[#F2F7FA] text-[#0F172A] hover:bg-[#CBE3F2]"
            }`}
          >
            Products
            {activeTab === "products" && (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[7px] border-b-[7px] border-x-transparent border-b-white/95"
              />
            )}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "solutions"}
            onClick={() => setActiveTab("solutions")}
            className={`relative py-4 text-center font-heading text-xs font-semibold uppercase tracking-[0.18em] transition-colors sm:text-sm ${
              activeTab === "solutions"
                ? "bg-[#26619C] text-white"
                : "bg-[#F2F7FA] text-[#0F172A] hover:bg-[#CBE3F2]"
            }`}
          >
            Solutions
            {activeTab === "solutions" && (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[7px] border-b-[7px] border-x-transparent border-b-white/95"
              />
            )}
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "products" ? (
          <>
            {isLoadingCategories ? (
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-56 animate-pulse bg-[#F2F7FA] sm:h-60"
                  />
                ))}
              </div>
            ) : categoriesError ? (
              <div className="mt-8 rounded-xl border border-[#CBE3F2] bg-[#F2F7FA] p-8 text-center">
                <AlertCircle className="mx-auto h-8 w-8 text-[#0076B6]" />
                <h3 className="mt-3 font-heading text-lg font-bold text-[#0F172A]">
                  Unable to Load Product Categories
                </h3>
                <p className="mt-1.5 text-sm text-[#0F172A]/80">
                  {categoriesError}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setReloadTick((t) => t + 1)}
                    className="inline-flex items-center gap-2 rounded-md bg-[#0076B6] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#26619C]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Retry</span>
                  </button>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 rounded-md border border-[#CBE3F2] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F172A] transition-colors hover:border-[#26619C]"
                  >
                    <span>Browse All Products</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ) : categories.length === 0 ? (
              <div className="mt-8 rounded-xl border border-[#CBE3F2] bg-[#F2F7FA] p-8 text-center">
                <p className="text-sm font-medium text-[#0F172A]">
                  No active product categories found.
                </p>
                <Link
                  href="/products"
                  className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#0076B6] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white"
                >
                  <span>Browse All Products</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <>
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {categories.map((category) => {
                    const rawSrc = category.categoryimage
                      ? resolveMediaUrl(category.categoryimage)
                      : FALLBACK_CATEGORY_IMAGE;
                    const safeSrc = failedImages[rawSrc]
                      ? FALLBACK_CATEGORY_IMAGE
                      : rawSrc;

                    return (
                      <Link
                        key={category.id}
                        href={`/products/category/${category.id}`}
                        className="group relative block h-56 overflow-hidden bg-[#F2F7FA] shadow-xs transition-shadow duration-300 hover:shadow-lg sm:h-60"
                      >
                        <Image
                          src={safeSrc}
                          alt={category.categoryname}
                          fill
                          unoptimized={isDynamicMedia(safeSrc)}
                          onError={() => markImageFailed(rawSrc)}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                        <div className="absolute inset-x-0 bottom-0 bg-black/65 px-4 py-3 text-center transition-colors duration-200 group-hover:bg-[#26619C]/92">
                          <h3 className="font-heading text-sm font-bold uppercase tracking-[0.07em] text-white line-clamp-1 sm:text-[15px]">
                            {category.categoryname}
                          </h3>
                          {category.description && (
                            <p className="mt-0.5 line-clamp-1 text-[11px] text-white/80">
                              {category.description}
                            </p>
                          )}
                        </div>
                      </Link>
                    );
                  })}

                  {/* Full Catalog Tile */}
                  <Link
                    href="/products"
                    className="group relative block h-56 overflow-hidden bg-[#26619C] shadow-xs transition-shadow duration-300 hover:shadow-lg sm:h-60"
                  >
                    <Image
                      src="/images/hero-irrigation.jpg"
                      alt="Full Irrigation Product Catalog"
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-x-0 bottom-0 bg-black/70 px-4 py-3 text-center transition-colors duration-200 group-hover:bg-[#26619C]/95">
                      <h3 className="inline-flex items-center justify-center gap-2 font-heading text-sm font-bold uppercase tracking-[0.07em] text-white sm:text-[15px]">
                        <span>View All Products</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </h3>
                    </div>
                  </Link>
                </div>

                {/* Category Quick Filter Strip */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/products/category/${cat.id}`}
                      className="rounded border border-[#CBE3F2] bg-[#F2F7FA] px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#26619C] hover:bg-[#26619C] hover:text-white"
                    >
                      {cat.categoryname}
                    </Link>
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution) => (
              <Link
                key={solution.slug}
                href={`/solutions#${solution.slug}`}
                className="group relative block h-56 overflow-hidden bg-[#F2F7FA] shadow-xs transition-shadow duration-300 hover:shadow-lg sm:h-60"
              >
                <Image
                  src={solution.heroImage}
                  alt={solution.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-x-0 bottom-0 bg-black/65 px-4 py-3 text-center transition-colors duration-200 group-hover:bg-[#26619C]/90">
                  <h3 className="font-heading text-sm font-bold uppercase tracking-[0.07em] text-white line-clamp-1 sm:text-[15px]">
                    {solution.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
