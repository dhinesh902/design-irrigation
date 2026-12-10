"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, ArrowRight, X } from "lucide-react";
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

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    updateUrlParams(cat, searchQuery);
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

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="rounded-xl border border-[#E2EBE2] bg-[#F5F8F5] p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#14532D]">
              <SlidersHorizontal className="h-4 w-4 text-[#22A447]" />
              Product Categories
            </div>
            <ul className="mt-4 space-y-1.5">
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryChange("all")}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                    selectedCategory === "all"
                      ? "bg-[#14532D] text-white"
                      : "text-[#1F2937] hover:bg-white"
                  }`}
                >
                  <span>All Products</span>
                  <span
                    className={`text-xs ${
                      selectedCategory === "all"
                        ? "text-emerald-200"
                        : "text-[#4B5563]"
                    }`}
                  >
                    {products.length}
                  </span>
                </button>
              </li>
              {productCategories.map((cat) => {
                const count = products.filter(
                  (p) => p.categorySlug === cat.slug
                ).length;
                const isActive = selectedCategory === cat.slug;
                return (
                  <li key={cat.slug}>
                    <button
                      type="button"
                      onClick={() => handleCategoryChange(cat.slug)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-[#14532D] text-white"
                          : "text-[#1F2937] hover:bg-white"
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span
                        className={`text-xs ${
                          isActive ? "text-emerald-200" : "text-[#4B5563]"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Engineering Consultation Box */}
          <div className="rounded-xl border border-[#E2EBE2] bg-white p-5 shadow-sm">
            <h3 className="font-heading text-base font-bold text-[#14532D]">
              Custom Hydraulic Sizing
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
              Need help matching pump flow, filtration micron grade, or valve
              sizing to your field layout?
            </p>
            <Link
              href="/contact?subject=Product%20Selection%20Enquiry"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#22A447] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1b8a3b] transition-colors"
            >
              Request Technical Help
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9">
          {/* Search & Mobile Category Pills */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5563]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search products by name, category, or application..."
                aria-label="Search products"
                className="w-full rounded-lg border border-[#D4E2D6] bg-white py-2.5 pl-10 pr-10 text-sm text-[#1F2937] placeholder:text-gray-400 focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#22A447]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#14532D]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <p className="text-sm font-medium text-[#4B5563]">
              Showing{" "}
              <span className="font-bold text-[#14532D]">
                {filteredProducts.length}
              </span>{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </p>
          </div>

          {/* Active category banner */}
          {activeCategoryObj && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E2EBE2] bg-[#F5F8F5] px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#168AAD]">
                  Selected Category
                </p>
                <h2 className="font-heading text-lg font-bold text-[#14532D]">
                  {activeCategoryObj.name}
                </h2>
                <p className="mt-0.5 text-sm text-[#4B5563]">
                  {activeCategoryObj.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCategoryChange("all")}
                className="text-xs font-semibold text-[#14532D] underline hover:text-[#22A447]"
              >
                Show All Categories
              </button>
            </div>
          )}

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="mt-10 rounded-xl border border-dashed border-[#D4E2D6] bg-[#F5F8F5]/50 p-12 text-center">
              <h3 className="font-heading text-lg font-bold text-[#14532D]">
                No matching products found
              </h3>
              <p className="mt-2 text-sm text-[#4B5563]">
                Try adjusting your search keywords or resetting the category
                filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                  router.replace("/products", { scroll: false });
                }}
                className="mt-5 inline-flex items-center rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F3F22]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E2EBE2] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#22A447]/60 hover:shadow-md"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="relative h-52 w-full overflow-hidden bg-[#F5F8F5]"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#168AAD]">
                        {product.categoryName}
                      </span>
                      <h3 className="mt-1 font-heading text-lg font-bold text-[#14532D]">
                        <Link
                          href={`/products/${product.slug}`}
                          className="hover:text-[#22A447] transition-colors"
                        >
                          {product.name}
                        </Link>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#F0F5F0]">
                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0F3F22] transition-colors"
                      >
                        View Details
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
