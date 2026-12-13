"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  ArrowRight,
  ChevronRight,
  X,
  Droplets,
  Sprout,
  Cpu,
  SlidersHorizontal,
  Filter,
  Gauge,
  Wrench,
  Radio,
  Leaf,
} from "lucide-react";
import { productCategories, products } from "@/data/products";

const categoryIcons: Record<string, React.ReactNode> = {
  sprinklers: <Droplets className="h-5 w-5" />,
  "drip-systems": <Sprout className="h-5 w-5" />,
  controllers: <Cpu className="h-5 w-5" />,
  valves: <SlidersHorizontal className="h-5 w-5" />,
  filters: <Filter className="h-5 w-5" />,
  pumps: <Gauge className="h-5 w-5" />,
  "pipes-fittings": <Wrench className="h-5 w-5" />,
  "sensors-automation": <Radio className="h-5 w-5" />,
};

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

  return (
    <div className="bg-white">
      {/* Split White-to-Sprinkler Products Hero matching reference UI */}
      <section className="relative overflow-hidden bg-white">
        <div className="relative min-h-[380px] lg:min-h-[430px]">
          <div className="relative h-60 w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[58%]">
            <Image
              src="/images/hero-irrigation.jpg"
              alt="Smart irrigation sprinklers watering green crops"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center"
            />
            <svg
              viewBox="0 0 180 460"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1 z-10 hidden h-full w-40 lg:block"
            >
              <path
                d="M0,0 L145,0 C85,150 45,300 95,460 L0,460 Z"
                fill="#FFFFFF"
              />
              <path
                d="M145,0 C85,150 45,300 95,460"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.65"
                strokeWidth="12"
              />
            </svg>
          </div>

          <div className="relative z-20 mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#1B7F37]">
                <span>Our Products</span>
                <span className="h-[1.5px] w-14 bg-[#22A447]/60" />
              </div>

              <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl leading-[1.1]">
                Smart Irrigation Solutions for a{" "}
                <span className="text-[#1B7F37]">Greener Tomorrow</span>
              </h1>

              <p className="mt-4 max-w-md text-base leading-relaxed text-[#4B5563]">
                Innovative and efficient irrigation products designed to
                conserve water and maximize productivity.
              </p>

              <div className="mt-7">
                <a
                  href="#product-range"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#14532D] px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#1B7F37] transition-colors"
                >
                  <span>Explore Our Products</span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15">
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom-right green wave accent matching reference */}
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-12 w-full"
          >
            <path
              d="M0,76 C450,76 920,76 1180,55 C1320,44 1390,18 1440,0 L1440,80 L0,80 Z"
              fill="#FFFFFF"
            />
            <path
              d="M960,76 C1160,72 1320,42 1440,0 L1440,16 C1330,52 1170,78 960,76 Z"
              fill="#22A447"
            />
          </svg>
        </div>
      </section>

      {/* Our Product Range — 4-Column Split Cards with Curved Image & Icon Badge */}
      <section id="product-range" className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="h-[1.5px] w-14 bg-[#22A447]/60" />
              <h2 className="font-heading text-3xl font-extrabold text-[#111827] sm:text-4xl">
                Our Product Range
              </h2>
              <span className="h-[1.5px] w-14 bg-[#22A447]/60" />
            </div>
            <p className="mt-2.5 text-sm text-[#4B5563] sm:text-base">
              Advanced irrigation solutions for modern agriculture and
              industries
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
                  className={`group flex items-stretch overflow-hidden rounded-2xl border bg-white p-2.5 text-left shadow-[0_8px_26px_rgba(20,83,45,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(20,83,45,0.12)] ${
                    isSelected
                      ? "border-[#22A447] ring-2 ring-[#22A447]/25"
                      : "border-[#E2EBE2] hover:border-[#22A447]/60"
                  }`}
                >
                  {/* Left Rounded Image with Curved White Cutout */}
                  <div className="relative h-28 w-[46%] shrink-0 overflow-hidden rounded-xl bg-[#F5F8F5]">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      sizes="180px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <svg
                      viewBox="0 0 36 120"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 -right-px h-full w-6"
                    >
                      <path
                        d="M36,0 L20,0 C4,40 4,80 20,120 L36,120 Z"
                        fill="#FFFFFF"
                      />
                    </svg>
                  </div>

                  {/* Right Icon Badge + Title + Know More Link */}
                  <div className="flex flex-1 flex-col items-center justify-between py-1.5 pl-2 pr-1 text-center">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                        isSelected
                          ? "bg-[#22A447] text-white"
                          : "bg-[#EAF7ED] text-[#1B7F37] group-hover:bg-[#22A447] group-hover:text-white"
                      }`}
                    >
                      {categoryIcons[cat.slug]}
                    </div>

                    <h3 className="mt-1.5 font-heading text-xs font-bold leading-snug text-[#111827] sm:text-[13px]">
                      {cat.name}
                    </h3>

                    <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#1B7F37]">
                      <span>Know More</span>
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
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
        className="border-t border-[#E2EBE2] bg-[#F5F8F5] py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Corporate Filter Control Card */}
          <div className="mb-8 overflow-hidden rounded-2xl border border-[#D4E2D6] bg-white shadow-[0_12px_36px_rgba(20,83,45,0.07)]">
            <div className="flex flex-col gap-4 bg-[#14532D] px-5 py-4 text-white sm:px-7 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4ADE80]">
                  Complete Irrigation Catalog
                </p>
                <p className="mt-0.5 font-heading text-base font-bold sm:text-lg">
                  Showing{" "}
                  <span className="text-[#4ADE80] tabular-nums">
                    {filteredProducts.length}
                  </span>{" "}
                  of {products.length} Irrigation Products &amp; Components
                </p>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5563]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder="Search rotors, valves, dripline, bends..."
                    aria-label="Search products"
                    className="h-10 w-full rounded-lg border border-white/15 bg-white pl-10 pr-9 text-xs font-medium text-[#111827] placeholder:text-gray-400 focus:border-[#22A447] focus:outline-none"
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

                {(selectedCategory !== "all" || searchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("all");
                      setSearchQuery("");
                      router.replace("/products", { scroll: false });
                    }}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white hover:bg-white hover:text-[#14532D] transition-colors"
                  >
                    <X className="h-3.5 w-3.5" />
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 px-5 py-4 sm:px-7">
              <button
                type="button"
                onClick={() => handleCategoryChange("all")}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  selectedCategory === "all"
                    ? "bg-[#14532D] text-white"
                    : "border border-[#E2EBE2] bg-[#FAFDF9] text-[#1F2937] hover:border-[#22A447]/60 hover:bg-white"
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
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                      isActive
                        ? "bg-[#14532D] text-white"
                        : "border border-[#E2EBE2] bg-[#FAFDF9] text-[#1F2937] hover:border-[#22A447]/60 hover:bg-white"
                    }`}
                  >
                    {cat.name} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {activeCategoryObj && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DCE7DD] bg-white px-5 py-3.5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#168AAD]">
                  Selected Range
                </p>
                <p className="font-heading text-base font-bold text-[#14532D]">
                  {activeCategoryObj.name} —{" "}
                  <span className="text-xs font-normal text-[#4B5563]">
                    {activeCategoryObj.description}
                  </span>
                </p>
              </div>
            </div>
          )}

          {/* Product Items Grid */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D4E2D6] bg-white p-12 text-center">
              <h3 className="font-heading text-lg font-bold text-[#14532D]">
                No matching products found
              </h3>
              <p className="mt-2 text-sm text-[#4B5563]">
                Try clearing your search terms or viewing All Products.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                  router.replace("/products", { scroll: false });
                }}
                className="mt-4 rounded-full bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group flex items-stretch overflow-hidden rounded-2xl border border-[#E2EBE2] bg-white p-2.5 shadow-[0_8px_26px_rgba(20,83,45,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22A447]/60 hover:shadow-[0_14px_32px_rgba(20,83,45,0.12)]"
                >
                  {/* Left Rounded Image with Curved White Cutout */}
                  <div className="relative min-h-[148px] w-[42%] shrink-0 overflow-hidden rounded-xl bg-[#F5F8F5]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 18vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <svg
                      viewBox="0 0 36 120"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 -right-px h-full w-6"
                    >
                      <path
                        d="M36,0 L20,0 C4,40 4,80 20,120 L36,120 Z"
                        fill="#FFFFFF"
                      />
                    </svg>
                  </div>

                  {/* Right Icon Badge + Name + Short Description + Know More */}
                  <div className="flex min-w-0 flex-1 flex-col justify-between py-1.5 pl-2.5 pr-1.5">
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF7ED] text-[#1B7F37] transition-colors group-hover:bg-[#22A447] group-hover:text-white">
                          {categoryIcons[product.categorySlug]}
                        </div>
                        <span className="truncate text-[10px] font-semibold uppercase tracking-wider text-[#168AAD]">
                          {product.categoryName}
                        </span>
                      </div>

                      <h3 className="mt-2 font-heading text-sm font-bold leading-snug text-[#111827] group-hover:text-[#14532D] line-clamp-2">
                        {product.name}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#4B5563]">
                        {product.shortDescription}
                      </p>
                    </div>

                    <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#1B7F37]">
                      <span>Know More</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Bottom "Let's Grow Together" Banner matching reference image */}
          <div className="relative mt-14 overflow-hidden rounded-2xl bg-[#14532D] text-white shadow-lg">
            <Image
              src="/images/cta-landscape.jpg"
              alt="Irrigated green agricultural rows"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-right"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0E3820] via-[#14532D]/95 to-[#14532D]/35" />

            <div className="relative flex flex-col items-start justify-between gap-6 px-6 py-7 sm:flex-row sm:items-center sm:px-10">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#4ADE80]">
                  <Leaf className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="font-heading text-2xl font-extrabold text-white">
                    Let&rsquo;s Grow Together
                  </h2>
                  <p className="mt-0.5 text-sm text-emerald-100/90">
                    Partner with us for sustainable and efficient irrigation
                    solutions.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <span className="hidden h-10 w-[1px] bg-white/25 sm:block" />
                <Link
                  href="/contact?subject=Product%20Enquiry"
                  className="inline-flex items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2.5 text-sm font-bold text-[#14532D] shadow-md hover:bg-[#F5F8F5] transition-colors"
                >
                  <span>Contact Us</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1B7F37] text-white">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
