"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
import {
  apiService,
  resolveMediaUrl,
  type CategoryItem,
  type ProductDetailsItem,
} from "@/services/apiService";

const FALLBACK_PRODUCT_IMAGE = "/images/products/sprinklers.jpg";

function isDynamicMedia(src: string): boolean {
  return (
    src.startsWith("/uploads/") ||
    src.startsWith("http://") ||
    src.startsWith("https://")
  );
}

export function CategoryProductsClient({
  categoryId,
}: {
  categoryId: number;
}) {
  const [reloadTick, setReloadTick] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [fetchState, setFetchState] = useState<{
    categoryId: number;
    tick: number;
    products: ProductDetailsItem[];
    categories: CategoryItem[];
    error: string | null;
  } | null>(null);

  useEffect(() => {
    let active = true;

    Promise.allSettled([
      apiService.getAllProducts({ status: "active", categoryid: categoryId }),
      apiService.getAllCategories("active"),
    ]).then(([productsRes, categoriesRes]) => {
      if (!active) return;

      const categories =
        categoriesRes.status === "fulfilled"
          ? categoriesRes.value.filter(
              (cat) => !cat.status || cat.status.toLowerCase() === "active"
            )
          : [];

      if (productsRes.status === "rejected") {
        setFetchState({
          categoryId,
          tick: reloadTick,
          products: [],
          categories,
          error:
            productsRes.reason instanceof Error
              ? productsRes.reason.message
              : "Unable to load products for this category.",
        });
        return;
      }

      const activeProducts = productsRes.value.filter(
        (prod) => !prod.status || prod.status.toLowerCase() === "active"
      );

      const matchedCategory = categories.find((c) => c.id === categoryId);
      if (matchedCategory) {
        document.title = `${matchedCategory.categoryname} | Design Irrigation`;
      }

      setFetchState({
        categoryId,
        tick: reloadTick,
        products: activeProducts,
        categories,
        error: null,
      });
    });

    return () => {
      active = false;
    };
  }, [categoryId, reloadTick]);

  const isLoading =
    fetchState === null ||
    fetchState.categoryId !== categoryId ||
    fetchState.tick !== reloadTick;

  const products = useMemo(
    () =>
      fetchState &&
      fetchState.categoryId === categoryId &&
      fetchState.tick === reloadTick
        ? fetchState.products
        : [],
    [fetchState, categoryId, reloadTick]
  );

  const categories = useMemo(
    () =>
      fetchState &&
      fetchState.categoryId === categoryId &&
      fetchState.tick === reloadTick
        ? fetchState.categories
        : [],
    [fetchState, categoryId, reloadTick]
  );

  const error =
    fetchState &&
    fetchState.categoryId === categoryId &&
    fetchState.tick === reloadTick
      ? fetchState.error
      : null;

  const activeCategory = categories.find((c) => c.id === categoryId);
  const categoryTitle = activeCategory?.categoryname || `Category #${categoryId}`;
  const categoryDescription =
    activeCategory?.description ||
    "Explore precision irrigation products engineered for efficiency, durability, and reliable water delivery.";

  const rawHeroImage = activeCategory?.categoryimage
    ? resolveMediaUrl(activeCategory.categoryimage)
    : "/images/hero-irrigation.jpg";
  const heroImage = failedImages[rawHeroImage]
    ? FALLBACK_PRODUCT_IMAGE
    : rawHeroImage;

  const markImageFailed = (src: string) => {
    if (src === FALLBACK_PRODUCT_IMAGE) return;
    setFailedImages((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (prod) =>
        prod.productname.toLowerCase().includes(q) ||
        (prod.shortdescription || "").toLowerCase().includes(q) ||
        (prod.description || "").toLowerCase().includes(q)
    );
  }, [products, searchQuery]);

  return (
    <div className="bg-white text-[#0F172A]">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#CBE3F2] bg-[#F2F7FA]/75">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0F172A]"
          >
            <Link href="/" className="transition-colors hover:text-[#0076B6]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#0076B6]" />
            <Link
              href="/products"
              className="transition-colors hover:text-[#0076B6]"
            >
              Products
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#0076B6]" />
            <span className="font-bold text-[#0F172A]">{categoryTitle}</span>
          </nav>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#0076B6] transition-colors hover:text-[#0F172A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>

      {/* Top 50/50 Category Split Hero */}
      <section className="border-b border-[#CBE3F2] bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col justify-center bg-[#26619C] px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="mx-auto w-full max-w-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#CBE3F2]">
                Product Category
              </p>
              <h1 className="mt-4 font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
                {categoryTitle}
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
                {categoryDescription}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-white">
                <span className="rounded-full bg-[#0076B6] px-3.5 py-1.5">
                  {isLoading
                    ? "Loading..."
                    : `${filteredProducts.length} Products`}
                </span>
                {categories.length > 0 && (
                  <span className="rounded-full bg-white/15 px-3.5 py-1.5">
                    {categories.length} Categories
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="relative min-h-[260px] bg-[#F2F7FA] sm:min-h-[340px] lg:min-h-[400px]">
            <Image
              src={heroImage}
              alt={categoryTitle}
              fill
              preload
              unoptimized={isDynamicMedia(heroImage)}
              onError={() => markImageFailed(rawHeroImage)}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Main Category Products Section */}
      <section className="bg-[#F2F7FA] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Switcher + Search Bar */}
          <div className="mb-10 rounded-xl border border-[#CBE3F2] bg-white p-6 shadow-[0_8px_28px_rgba(38,97,156,0.05)] sm:p-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0076B6]">
                  <span className="h-[2px] w-6 bg-[#0076B6]" />
                  <span>{categoryTitle}</span>
                </div>
                <h2 className="mt-2 font-heading text-2xl font-bold text-[#0F172A] sm:text-3xl">
                  {isLoading
                    ? "Loading Products..."
                    : `Showing ${filteredProducts.length} ${
                        filteredProducts.length === 1 ? "Product" : "Products"
                      }`}
                </h2>
              </div>

              <div className="relative w-full sm:w-80">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F172A]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter products in this category..."
                  aria-label="Filter products in category"
                  className="h-11 w-full rounded-md border border-[#CBE3F2] bg-[#F2F7FA] pl-10 pr-9 text-xs font-medium text-[#0F172A] placeholder:text-[#0F172A]/65 focus:border-[#26619C] focus:bg-white focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear filter"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0F172A]/70 hover:text-[#0F172A]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {categories.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2 border-t border-[#CBE3F2] pt-5">
                {categories.map((cat) => {
                  const isActive = cat.id === categoryId;
                  return (
                    <Link
                      key={cat.id}
                      href={`/products/category/${cat.id}`}
                      className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                        isActive
                          ? "bg-[#26619C] text-white"
                          : "border border-[#CBE3F2] bg-[#F2F7FA] text-[#0F172A] hover:border-[#26619C] hover:bg-white"
                      }`}
                    >
                      {cat.categoryname}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Loading / Error / Empty / Products Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-80 animate-pulse rounded-xl bg-white"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-xl border border-[#CBE3F2] bg-white p-10 text-center shadow-xs">
              <AlertCircle className="mx-auto h-10 w-10 text-[#0076B6]" />
              <h3 className="mt-4 font-heading text-xl font-bold text-[#0F172A]">
                Unable to Load Category Products
              </h3>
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
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#CBE3F2] bg-white p-12 text-center">
              <h3 className="font-heading text-lg font-bold text-[#0F172A]">
                No products found in this category
              </h3>
              <p className="mt-2 text-sm text-[#0F172A]/75">
                {searchQuery
                  ? "Try clearing your search filter or browsing another category."
                  : "Products will appear here once added to this category."}
              </p>
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="mt-5 rounded-md bg-[#0076B6] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white"
                >
                  Clear Filter
                </button>
              ) : (
                <Link
                  href="/products"
                  className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#0076B6] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white"
                >
                  <span>View All Products</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => {
                const rawThumb = product.thumnailimage
                  ? resolveMediaUrl(product.thumnailimage)
                  : FALLBACK_PRODUCT_IMAGE;
                const safeThumb = failedImages[rawThumb]
                  ? FALLBACK_PRODUCT_IMAGE
                  : rawThumb;

                return (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[#CBE3F2] bg-white shadow-[0_10px_28px_rgba(38,97,156,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0076B6] hover:shadow-[0_18px_38px_rgba(38,97,156,0.14)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2F7FA]">
                      <Image
                        src={safeThumb}
                        alt={product.productname}
                        fill
                        unoptimized={isDynamicMedia(safeThumb)}
                        onError={() => markImageFailed(rawThumb)}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h3 className="font-heading text-base font-bold leading-snug text-[#0F172A] line-clamp-2 transition-colors group-hover:text-[#0076B6]">
                          {product.productname}
                        </h3>
                        {product.shortdescription && (
                          <p className="mt-2 text-xs leading-relaxed text-[#0F172A]/80 line-clamp-3">
                            {product.shortdescription}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 space-y-3 border-t border-[#CBE3F2]/70 pt-3.5">
                        {(product.radius ||
                          product.precipitationrate ||
                          product.warranty) && (
                          <div className="flex flex-wrap gap-1.5">
                            {product.radius && (
                              <span className="rounded bg-[#F2F7FA] px-2.5 py-1 text-[10px] font-semibold text-[#0F172A]">
                                Radius: {product.radius}
                              </span>
                            )}
                            {product.precipitationrate && (
                              <span className="rounded bg-[#F2F7FA] px-2.5 py-1 text-[10px] font-semibold text-[#0F172A]">
                                Rate: {product.precipitationrate}
                              </span>
                            )}
                            {product.warranty && (
                              <span className="rounded bg-[#CBE3F2]/60 px-2.5 py-1 text-[10px] font-semibold text-[#0F172A]">
                                Warranty: {product.warranty}
                              </span>
                            )}
                          </div>
                        )}

                        <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#0076B6]">
                          <span>View Product Details</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
