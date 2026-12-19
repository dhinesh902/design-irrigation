"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { productCategories, products } from "@/data/products";

export function ProductCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const urlCategory = searchParams.get("category") || "all";
  const urlQuery = searchParams.get("q") || "";

  const [prevParams, setPrevParams] = useState({
    category: urlCategory,
    q: urlQuery,
  });
  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [searchQuery, setSearchQuery] = useState(urlQuery);

  if (prevParams.category !== urlCategory || prevParams.q !== urlQuery) {
    setPrevParams({ category: urlCategory, q: urlQuery });
    setSelectedCategory(urlCategory);
    setSearchQuery(urlQuery);
  }

  const updateUrlParams = (cat: string, q: string) => {
    const params = new URLSearchParams();
    if (cat && cat !== "all") params.set("category", cat);
    if (q.trim()) params.set("q", q.trim());
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const handleCategoryChange = (cat: string, scrollToCatalog = false) => {
    setSelectedCategory(cat);
    updateUrlParams(cat, searchQuery);
    if (scrollToCatalog) {
      const el = document.getElementById("catalog-directory");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    updateUrlParams(selectedCategory, value);
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.categorySlug === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.categoryName.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.applications.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const activeCategoryObj = productCategories.find(
    (c) => c.slug === selectedCategory
  );

  const heroTitle = activeCategoryObj
    ? activeCategoryObj.name
    : searchQuery.trim()
    ? `Results for "${searchQuery.trim()}"`
    : "Smart Irrigation Products";

  const heroDescription = activeCategoryObj
    ? activeCategoryObj.description
    : "Innovative and efficient irrigation products engineered to conserve water and maximize agricultural and landscape productivity.";

  const heroImage = activeCategoryObj
    ? activeCategoryObj.image
    : "/images/hero-irrigation.jpg";

  return (
    <div className="bg-white">
      {/* Top 50/50 Olive Green & Dynamic Product Photo Split Card */}
      <section className="border-b border-[#E6E2D5] bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Deep Olive-Green Editorial Panel */}
          <div className="flex flex-col justify-center bg-[#354E33] px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="mx-auto w-full max-w-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ECC95B]">
                {activeCategoryObj ? "Product Range" : "Our Products"}
              </p>
              <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] leading-[1.08]">
                {heroTitle}
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
                {heroDescription}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-white">
                <span className="rounded-full bg-[#607D4F] px-3.5 py-1.5">
                  {filteredProducts.length} Products
                </span>
                <span className="rounded-full bg-white/15 px-3.5 py-1.5">
                  {productCategories.length} Categories
                </span>
              </div>
            </div>
          </div>

          {/* Right Dynamic Product / Hero Photo */}
          <div className="relative min-h-[260px] sm:min-h-[340px] lg:min-h-[400px]">
            <Image
              src={heroImage}
              alt={heroTitle}
              fill
              preload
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
              <span className="h-[2px] w-14 bg-[#D6B13A]" />
              <h2 className="font-heading text-3xl font-extrabold text-[#2F462F] sm:text-4xl">
                Our Product Range
              </h2>
              <span className="h-[2px] w-14 bg-[#D6B13A]" />
            </div>
            <p className="mt-2.5 text-sm text-[#5A6558] sm:text-base">
              Advanced irrigation solutions for modern agriculture and
              industries
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {productCategories.map((cat) => {
              const isSelected = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() =>
                    handleCategoryChange(
                      isSelected ? "all" : cat.slug,
                      true
                    )
                  }
                  className={`group relative block h-52 overflow-hidden bg-[#F3F2EE] text-left shadow-xs transition-all duration-300 hover:shadow-lg sm:h-56 ${
                    isSelected ? "ring-2 ring-[#ECC95B]" : ""
                  }`}
                >
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div
                    className={`absolute inset-x-0 bottom-0 px-4 py-3 text-center transition-colors duration-200 ${
                      isSelected
                        ? "bg-[#354E33]/95"
                        : "bg-black/65 group-hover:bg-[#354E33]/92"
                    }`}
                  >
                    <h3 className="font-heading text-sm font-bold uppercase tracking-[0.07em] text-white line-clamp-1">
                      {cat.name}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Complete Filterable Product Portfolio Directory */}
      <section
        id="catalog-directory"
        className="border-t border-[#E6E2D5] bg-[#FAF8F2] py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Redesigned Clean Editorial Catalog Bar */}
          <div className="mb-10 rounded-xl border border-[#E6E2D5] bg-white p-6 shadow-[0_8px_28px_rgba(29,45,27,0.05)] sm:p-7">
            <div className="flex flex-col gap-5 border-b border-[#EFECE2] pb-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#607D4F]">
                  <span className="h-[2px] w-6 bg-[#D6B13A]" />
                  <span>Complete Irrigation Catalog</span>
                </div>
                <h2 className="mt-2 font-heading text-2xl font-bold text-[#2F462F] sm:text-3xl">
                  Showing{" "}
                  <span className="tabular-nums text-[#354E33]">
                    {filteredProducts.length}
                  </span>{" "}
                  of {products.length} Irrigation Products
                </h2>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A6558]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder="Search rotors, valves, dripline..."
                    aria-label="Search products"
                    className="h-11 w-full rounded-md border border-[#E6E2D5] bg-[#FAF8F2] pl-10 pr-9 text-xs font-medium text-[#1D2D1B] placeholder:text-[#5A6558]/70 focus:border-[#354E33] focus:bg-white focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => handleSearchChange("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A6558] hover:text-[#2F462F]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {(selectedCategory !== "all" || searchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("all");
                      setSearchQuery("");
                      router.replace("/products", { scroll: false });
                    }}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md bg-[#ECC95B] px-4 text-xs font-extrabold uppercase tracking-wider text-[#1D2D1B] hover:bg-[#F5D673] transition-colors"
                  >
                    <X className="h-3.5 w-3.5" />
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Clean Category Filter Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleCategoryChange("all")}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                  selectedCategory === "all"
                    ? "bg-[#354E33] text-white"
                    : "border border-[#E6E2D5] bg-[#FAF8F2] text-[#2F462F] hover:border-[#354E33] hover:bg-white"
                }`}
              >
                All Products ({products.length})
              </button>
              {productCategories.map((cat) => {
                const count = products.filter(
                  (p) => p.categorySlug === cat.slug
                ).length;
                const isActive = selectedCategory === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => handleCategoryChange(cat.slug)}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                      isActive
                        ? "bg-[#354E33] text-white"
                        : "border border-[#E6E2D5] bg-[#FAF8F2] text-[#2F462F] hover:border-[#354E33] hover:bg-white"
                    }`}
                  >
                    {cat.name} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Items Grid */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#E6E2D5] bg-white p-12 text-center">
              <h3 className="font-heading text-lg font-bold text-[#2F462F]">
                No matching products found
              </h3>
              <p className="mt-2 text-sm text-[#5A6558]">
                Try clearing your search terms or viewing All Products.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                  router.replace("/products", { scroll: false });
                }}
                className="mt-4 rounded-md bg-[#ECC95B] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#1D2D1B]"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group relative block h-56 overflow-hidden bg-[#F3F2EE] shadow-xs transition-shadow duration-300 hover:shadow-lg sm:h-60"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-x-0 bottom-0 bg-black/65 px-4 py-3 text-center transition-colors duration-200 group-hover:bg-[#354E33]/92">
                    <h3 className="font-heading text-sm font-bold uppercase tracking-[0.07em] text-white line-clamp-1 sm:text-[15px]">
                      {product.name}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
