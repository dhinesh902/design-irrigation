"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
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

const FALLBACK_IMAGE = "/images/products/sprinklers.jpg";

function isDynamicMedia(src: string): boolean {
  return (
    src.startsWith("/uploads/") ||
    src.startsWith("http://") ||
    src.startsWith("https://")
  );
}

function normalizeText(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function ProductCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const urlCategoryParam = searchParams.get("category") || "all";
  const urlCategoryIdParam = searchParams.get("categoryId") || "";
  const urlQuery = searchParams.get("q") || "";

  const parsedUrlCategoryId =
    /^\d+$/.test(urlCategoryIdParam) && Number(urlCategoryIdParam) > 0
      ? Number(urlCategoryIdParam)
      : null;

  const [prevUrlKey, setPrevUrlKey] = useState(
    `${urlCategoryParam}|${urlCategoryIdParam}|${urlQuery}`
  );
  const [selectedCategorySlug, setSelectedCategorySlug] =
    useState(urlCategoryParam);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    parsedUrlCategoryId
  );
  const [searchQuery, setSearchQuery] = useState(urlQuery);
  const [reloadTick, setReloadTick] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const currentUrlKey = `${urlCategoryParam}|${urlCategoryIdParam}|${urlQuery}`;
  if (currentUrlKey !== prevUrlKey) {
    setPrevUrlKey(currentUrlKey);
    setSelectedCategorySlug(urlCategoryParam);
    setSelectedCategoryId(parsedUrlCategoryId);
    setSearchQuery(urlQuery);
  }

  const [categoriesState, setCategoriesState] = useState<{
    tick: number;
    items: CategoryItem[];
    error: string | null;
  } | null>(null);

  const [productsState, setProductsState] = useState<{
    categoryId: number | null;
    tick: number;
    items: ProductDetailsItem[];
    error: string | null;
  } | null>(null);

  useEffect(() => {
    let active = true;

    apiService
      .getAllCategories("active")
      .then((data) => {
        if (!active) return;
        const activeCats = data.filter(
          (cat) => !cat.status || cat.status.toLowerCase() === "active"
        );
        setCategoriesState({ tick: reloadTick, items: activeCats, error: null });
      })
      .catch((error) => {
        if (!active) return;
        setCategoriesState({
          tick: reloadTick,
          items: [],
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

  const categories = useMemo(
    () => (categoriesState?.items ? categoriesState.items : []),
    [categoriesState]
  );

  // Resolve ?category=<slug> if present and numeric categoryId wasn't explicitly set
  const resolvedCategoryId = useMemo(() => {
    if (selectedCategoryId !== null) return selectedCategoryId;
    if (selectedCategorySlug && selectedCategorySlug !== "all") {
      const targetNorm = normalizeText(selectedCategorySlug);
      const matched = categories.find(
        (c) =>
          normalizeText(c.categoryname) === targetNorm ||
          normalizeText(c.categoryname).includes(targetNorm)
      );
      if (matched) return matched.id;
    }
    return null;
  }, [selectedCategoryId, selectedCategorySlug, categories]);

  useEffect(() => {
    let active = true;

    // When resolvedCategoryId is null ("All Products"), omit categoryid field
    const requestParams =
      resolvedCategoryId !== null
        ? { status: "active", categoryid: resolvedCategoryId }
        : { status: "active" };

    apiService
      .getAllProducts(requestParams)
      .then((data) => {
        if (!active) return;
        const activeProds = data.filter(
          (prod) => !prod.status || prod.status.toLowerCase() === "active"
        );
        setProductsState({
          categoryId: resolvedCategoryId,
          tick: reloadTick,
          items: activeProds,
          error: null,
        });
      })
      .catch((error) => {
        if (!active) return;
        setProductsState({
          categoryId: resolvedCategoryId,
          tick: reloadTick,
          items: [],
          error:
            error instanceof Error
              ? error.message
              : "Unable to load products.",
        });
      });

    return () => {
      active = false;
    };
  }, [resolvedCategoryId, reloadTick]);

  const isLoadingCategories =
    categoriesState === null || categoriesState.tick !== reloadTick;
  const isLoadingProducts =
    productsState === null ||
    productsState.categoryId !== resolvedCategoryId ||
    productsState.tick !== reloadTick;

  const products = useMemo(
    () =>
      productsState &&
      productsState.categoryId === resolvedCategoryId &&
      productsState.tick === reloadTick
        ? productsState.items
        : [],
    [productsState, resolvedCategoryId, reloadTick]
  );

  const productsError =
    productsState &&
    productsState.categoryId === resolvedCategoryId &&
    productsState.tick === reloadTick
      ? productsState.error
      : null;

  const updateUrlParams = (catId: number | null, q: string) => {
    const params = new URLSearchParams();
    if (catId !== null) params.set("categoryId", String(catId));
    if (q.trim()) params.set("q", q.trim());
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const handleCategorySelect = (
    catId: number | null,
    scrollToCatalog = false
  ) => {
    setSelectedCategoryId(catId);
    setSelectedCategorySlug("all");
    updateUrlParams(catId, searchQuery);
    if (scrollToCatalog) {
      const el = document.getElementById("catalog-directory");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    updateUrlParams(resolvedCategoryId, value);
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter((product) => {
      return (
        product.productname.toLowerCase().includes(q) ||
        (product.shortdescription || "").toLowerCase().includes(q) ||
        (product.description || "").toLowerCase().includes(q)
      );
    });
  }, [products, searchQuery]);

  const activeCategoryObj = categories.find(
    (c) => c.id === resolvedCategoryId
  );

  const heroTitle = activeCategoryObj
    ? activeCategoryObj.categoryname
    : searchQuery.trim()
    ? `Results for "${searchQuery.trim()}"`
    : "Smart Irrigation Products";

  const heroDescription = activeCategoryObj?.description
    ? activeCategoryObj.description
    : "Innovative and efficient irrigation products engineered to conserve water and maximize agricultural and landscape productivity.";

  const rawHeroImage = activeCategoryObj?.categoryimage
    ? resolveMediaUrl(activeCategoryObj.categoryimage)
    : "/images/hero-irrigation.jpg";
  const heroImage = failedImages[rawHeroImage]
    ? FALLBACK_IMAGE
    : rawHeroImage;

  const markImageFailed = (src: string) => {
    if (src === FALLBACK_IMAGE) return;
    setFailedImages((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  return (
    <div className="bg-white">
      {/* Top 50/50 Primary & Dynamic Product Photo Split Card */}
      <section className="border-b border-[#CBE3F2] bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col justify-center bg-[#26619C] px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="mx-auto w-full max-w-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#CBE3F2]">
                {activeCategoryObj ? "Product Range" : "Our Products"}
              </p>
              <h1 className="mt-4 font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
                {heroTitle}
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
                {heroDescription}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-white">
                <span className="rounded-full bg-[#0076B6] px-3.5 py-1.5">
                  {isLoadingProducts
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
              alt={heroTitle}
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

      {/* Our Product Range */}
      <section id="product-range" className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="h-[2px] w-14 bg-[#0076B6]" />
              <h2 className="font-heading text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
                Our Product Range
              </h2>
              <span className="h-[2px] w-14 bg-[#0076B6]" />
            </div>
            <p className="mt-2.5 text-sm text-[#0F172A] sm:text-base">
              Advanced irrigation solutions for modern agriculture and
              industries
            </p>
          </div>

          {isLoadingCategories ? (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-52 animate-pulse bg-[#F2F7FA] sm:h-56"
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((cat) => {
                const isSelected = resolvedCategoryId === cat.id;
                const rawCatImg = cat.categoryimage
                  ? resolveMediaUrl(cat.categoryimage)
                  : FALLBACK_IMAGE;
                const safeCatImg = failedImages[rawCatImg]
                  ? FALLBACK_IMAGE
                  : rawCatImg;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() =>
                      handleCategorySelect(isSelected ? null : cat.id, true)
                    }
                    className={`group relative block h-52 overflow-hidden bg-[#F2F7FA] text-left shadow-xs transition-all duration-300 hover:shadow-lg sm:h-56 ${
                      isSelected ? "ring-2 ring-[#0076B6]" : ""
                    }`}
                  >
                    <Image
                      src={safeCatImg}
                      alt={cat.categoryname}
                      fill
                      unoptimized={isDynamicMedia(safeCatImg)}
                      onError={() => markImageFailed(rawCatImg)}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div
                      className={`absolute inset-x-0 bottom-0 px-4 py-3 text-center transition-colors duration-200 ${
                        isSelected
                          ? "bg-[#26619C]/95"
                          : "bg-black/65 group-hover:bg-[#26619C]/92"
                      }`}
                    >
                      <h3 className="font-heading text-sm font-bold uppercase tracking-[0.07em] text-white line-clamp-1">
                        {cat.categoryname}
                      </h3>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Complete Filterable Product Portfolio Directory */}
      <section
        id="catalog-directory"
        className="border-t border-[#CBE3F2] bg-[#F2F7FA] py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 rounded-xl border border-[#CBE3F2] bg-white p-6 shadow-[0_8px_28px_rgba(38,97,156,0.05)] sm:p-7">
            <div className="flex flex-col gap-5 border-b border-[#CBE3F2] pb-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0076B6]">
                  <span className="h-[2px] w-6 bg-[#0076B6]" />
                  <span>Complete Irrigation Catalog</span>
                </div>
                <h2 className="mt-2 font-heading text-2xl font-bold text-[#0F172A] sm:text-3xl">
                  {isLoadingProducts ? (
                    "Loading Irrigation Products..."
                  ) : (
                    <>
                      Showing{" "}
                      <span className="tabular-nums text-[#0F172A]">
                        {filteredProducts.length}
                      </span>{" "}
                      {filteredProducts.length === 1 ? "Product" : "Products"}
                    </>
                  )}
                </h2>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F172A]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder="Search rotors, valves, dripline..."
                    aria-label="Search products"
                    className="h-11 w-full rounded-md border border-[#CBE3F2] bg-[#F2F7FA] pl-10 pr-9 text-xs font-medium text-[#0F172A] placeholder:text-[#0F172A]/70 focus:border-[#26619C] focus:bg-white focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => handleSearchChange("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0F172A] hover:text-[#0F172A]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {(resolvedCategoryId !== null || searchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategoryId(null);
                      setSelectedCategorySlug("all");
                      setSearchQuery("");
                      router.replace("/products", { scroll: false });
                    }}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md bg-[#0076B6] px-4 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#26619C]"
                  >
                    <X className="h-3.5 w-3.5" />
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleCategorySelect(null)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                  resolvedCategoryId === null
                    ? "bg-[#26619C] text-white"
                    : "border border-[#CBE3F2] bg-[#F2F7FA] text-[#0F172A] hover:border-[#26619C] hover:bg-white"
                }`}
              >
                All Products
              </button>
              {categories.map((cat) => {
                const isActive = resolvedCategoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategorySelect(cat.id)}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                      isActive
                        ? "bg-[#26619C] text-white"
                        : "border border-[#CBE3F2] bg-[#F2F7FA] text-[#0F172A] hover:border-[#26619C] hover:bg-white"
                    }`}
                  >
                    {cat.categoryname}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Items Grid */}
          {isLoadingProducts ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-80 animate-pulse rounded-xl bg-white"
                />
              ))}
            </div>
          ) : productsError ? (
            <div className="rounded-xl border border-[#CBE3F2] bg-white p-10 text-center">
              <AlertCircle className="mx-auto h-10 w-10 text-[#0076B6]" />
              <h3 className="mt-4 font-heading text-lg font-bold text-[#0F172A]">
                Unable to Load Products
              </h3>
              <p className="mt-2 text-sm text-[#0F172A]/80">{productsError}</p>
              <button
                type="button"
                onClick={() => setReloadTick((t) => t + 1)}
                className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#0076B6] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#26619C]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Retry</span>
              </button>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#CBE3F2] bg-white p-12 text-center">
              <h3 className="font-heading text-lg font-bold text-[#0F172A]">
                No matching products found
              </h3>
              <p className="mt-2 text-sm text-[#0F172A]">
                Try clearing your search terms or viewing All Products.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategoryId(null);
                  setSelectedCategorySlug("all");
                  setSearchQuery("");
                  router.replace("/products", { scroll: false });
                }}
                className="mt-4 rounded-md bg-[#0076B6] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProducts.map((product) => {
                const rawThumb = product.thumnailimage
                  ? resolveMediaUrl(product.thumnailimage)
                  : FALLBACK_IMAGE;
                const safeThumb = failedImages[rawThumb]
                  ? FALLBACK_IMAGE
                  : rawThumb;
                const categoryName =
                  categories.find((c) => c.id === product.categoryid)
                    ?.categoryname || "Irrigation Product";
                const metaLine = product.radius
                  ? `Radius: ${product.radius}`
                  : product.precipitationrate
                  ? `Rate: ${product.precipitationrate}`
                  : product.warranty
                  ? `Warranty: ${product.warranty}`
                  : "View Product Details";

                return (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    className="group flex flex-col border border-[#CBE3F2] bg-white p-3.5 transition-all duration-200 hover:-translate-y-1 hover:border-[#0076B6] hover:shadow-[0_12px_28px_rgba(38,97,156,0.12)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2F7FA]">
                      <Image
                        src={safeThumb}
                        alt={product.productname}
                        fill
                        unoptimized={isDynamicMedia(safeThumb)}
                        onError={() => markImageFailed(rawThumb)}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="mt-3.5 flex flex-1 flex-col justify-between">
                      <h3 className="font-heading text-sm font-bold leading-snug text-[#0F172A] line-clamp-2 transition-colors group-hover:text-[#0076B6]">
                        {product.productname}
                      </h3>

                      <div className="mt-2">
                        <p className="line-clamp-1 text-xs font-medium text-[#0076B6]">
                          {categoryName}
                        </p>
                        <p className="mt-1 line-clamp-1 text-[11px] text-[#0F172A]/60">
                          {metaLine}
                        </p>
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
