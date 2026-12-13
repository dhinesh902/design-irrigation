"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Search,
  X,
  ArrowRight,
  Droplets,
  Sprout,
  Cpu,
  SlidersHorizontal,
  Filter,
  Gauge,
  Wrench,
  Radio,
  Trees,
  CloudRain,
  Leaf,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { productCategories, products } from "@/data/products";
import { solutions } from "@/data/solutions";

const categoryIcons: Record<string, React.ReactNode> = {
  sprinklers: <Droplets className="h-4 w-4" />,
  "drip-systems": <Sprout className="h-4 w-4" />,
  controllers: <Cpu className="h-4 w-4" />,
  valves: <SlidersHorizontal className="h-4 w-4" />,
  filters: <Filter className="h-4 w-4" />,
  pumps: <Gauge className="h-4 w-4" />,
  "pipes-fittings": <Wrench className="h-4 w-4" />,
  "sensors-automation": <Radio className="h-4 w-4" />,
};

const solutionIcons: Record<string, React.ReactNode> = {
  "agricultural-irrigation": <Sprout className="h-4 w-4" />,
  "landscape-irrigation": <Trees className="h-4 w-4" />,
  "drip-irrigation": <Droplets className="h-4 w-4" />,
  "sprinkler-irrigation": <CloudRain className="h-4 w-4" />,
  "smart-irrigation-systems": <Cpu className="h-4 w-4" />,
  "water-management-solutions": <Gauge className="h-4 w-4" />,
};

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [activeMegaMenu, setActiveMegaMenu] = useState<
    "products" | "solutions" | null
  >(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<
    "products" | "solutions" | null
  >(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setActiveMegaMenu(null);
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMegaMenu(null);
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const searchResults =
    searchQuery.trim().length > 1
      ? products
          .filter((p) => {
            const q = searchQuery.toLowerCase();
            return (
              p.name.toLowerCase().includes(q) ||
              p.categoryName.toLowerCase().includes(q) ||
              p.shortDescription.toLowerCase().includes(q)
            );
          })
          .slice(0, 6)
      : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      setSearchOpen(false);
      router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      setSearchOpen(false);
      router.push("/products");
    }
  };

  const navLinkClass = (href: string) => {
    const isActive = pathname === href;
    return `inline-flex items-center gap-1 px-4 py-2 text-sm font-semibold transition-all rounded-full ${
      isActive
        ? "bg-[#22A447] text-white shadow-sm"
        : "text-[#1F2937] hover:text-[#14532D] hover:bg-[#F5F8F5]"
    }`;
  };

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setActiveMegaMenu(null)}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E2EBE2]"
          : "bg-white/95 backdrop-blur-md border-b border-[#E2EBE2]/60"
      }`}
    >
      {/* Main Clean Single-Row Nav Bar */}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1.5"
        >
          <Link href="/" className={navLinkClass("/")}>
            Home
          </Link>
          <Link href="/about" className={navLinkClass("/about")}>
            About Us
          </Link>

          {/* Products Mega Trigger */}
          <div
            onMouseEnter={() => setActiveMegaMenu("products")}
            className="relative"
          >
            <button
              type="button"
              onClick={() =>
                setActiveMegaMenu(
                  activeMegaMenu === "products" ? null : "products"
                )
              }
              aria-expanded={activeMegaMenu === "products"}
              className={`inline-flex items-center gap-1 px-4 py-2 text-sm font-semibold transition-all rounded-full ${
                pathname.startsWith("/products")
                  ? "bg-[#22A447] text-white shadow-sm"
                  : activeMegaMenu === "products"
                  ? "bg-[#F5F8F5] text-[#14532D]"
                  : "text-[#1F2937] hover:text-[#14532D] hover:bg-[#F5F8F5]"
              }`}
            >
              Products
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  activeMegaMenu === "products" ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          {/* Solutions Mega Trigger */}
          <div
            onMouseEnter={() => setActiveMegaMenu("solutions")}
            className="relative"
          >
            <button
              type="button"
              onClick={() =>
                setActiveMegaMenu(
                  activeMegaMenu === "solutions" ? null : "solutions"
                )
              }
              aria-expanded={activeMegaMenu === "solutions"}
              className={`inline-flex items-center gap-1 px-4 py-2 text-sm font-semibold transition-all rounded-full ${
                pathname.startsWith("/solutions")
                  ? "bg-[#22A447] text-white shadow-sm"
                  : activeMegaMenu === "solutions"
                  ? "bg-[#F5F8F5] text-[#14532D]"
                  : "text-[#1F2937] hover:text-[#14532D] hover:bg-[#F5F8F5]"
              }`}
            >
              Solutions
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  activeMegaMenu === "solutions" ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          <Link href="/projects" className={navLinkClass("/projects")}>
            Our Projects
          </Link>
          <Link href="/contact" className={navLinkClass("/contact")}>
            Contact Us
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search products"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2EBE2] bg-white text-[#1F2937] hover:border-[#22A447] hover:text-[#14532D] transition-colors"
          >
            {searchOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Search className="h-4 w-4" />
            )}
          </button>

          <Link
            href="/contact?subject=Quote%20Request"
            className="hidden sm:inline-flex items-center gap-2.5 rounded-full bg-[#1B7F37] py-1.5 pl-1.5 pr-4 text-sm font-semibold text-white shadow-sm hover:bg-[#14532D] transition-colors"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1B7F37]">
              <ArrowRight className="h-4 w-4" />
            </span>
            <span>Get in Touch</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#E2EBE2] text-[#1F2937] hover:bg-[#F5F8F5]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Global Search Drawer */}
      {searchOpen && (
        <div className="border-t border-[#E2EBE2] bg-[#F5F8F5] px-4 py-4 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <form onSubmit={handleSearchSubmit} className="relative flex gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5563]" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search sprinklers, drip emitters, smart controllers, valves, pumps..."
                  className="w-full rounded-full border border-[#D1DFD3] bg-white py-2.5 pl-10 pr-4 text-sm text-[#1F2937] placeholder:text-gray-400 focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#22A447]/20"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-[#1B7F37] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14532D] transition-colors"
              >
                Search
              </button>
            </form>

            {searchResults.length > 0 && (
              <div className="mt-3 rounded-xl border border-[#E2EBE2] bg-white divide-y divide-[#F0F5F0] shadow-md">
                {searchResults.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between px-4 py-2.5 hover:bg-[#F5F8F5] transition-colors"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#14532D]">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#4B5563]">
                        {product.categoryName}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#22A447]" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mega Menu: Products */}
      {activeMegaMenu === "products" && (
        <div className="hidden lg:block absolute left-0 right-0 top-full z-50 px-6 pt-2">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#DCE7DD] bg-white shadow-[0_24px_60px_rgba(20,83,45,0.16)]">
            <div className="grid grid-cols-12 gap-6 p-7">
              <div className="col-span-8">
                <div className="mb-4 flex items-center justify-between border-b border-[#EDF3EE] pb-3">
                  <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#1B7F37]">
                    <span className="h-[2px] w-6 bg-[#22A447]" />
                    <span>Our Product Range</span>
                  </div>
                  <Link
                    href="/products"
                    onClick={() => setActiveMegaMenu(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F0F9F2] px-3.5 py-1.5 text-xs font-semibold text-[#14532D] hover:bg-[#14532D] hover:text-white transition-colors"
                  >
                    <span>View Full Catalog</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {productCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/products?category=${cat.slug}`}
                      onClick={() => setActiveMegaMenu(null)}
                      className="group flex items-stretch overflow-hidden rounded-2xl border border-[#E2EBE2] bg-white p-1.5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22A447]/65 hover:shadow-md"
                    >
                      {/* Left Rounded Thumbnail with Curved White Cutout */}
                      <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F5F8F5]">
                        <Image
                          src={cat.image}
                          alt={cat.name}
                          fill
                          sizes="96px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <svg
                          viewBox="0 0 24 80"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 -right-px h-full w-4"
                        >
                          <path
                            d="M24,0 L12,0 C2,26 2,54 12,80 L24,80 Z"
                            fill="#FFFFFF"
                          />
                        </svg>
                      </div>

                      {/* Right Icon Badge + Title + Short Description */}
                      <div className="flex min-w-0 flex-1 items-center gap-2.5 px-2.5 py-1">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF7ED] text-[#1B7F37] transition-colors group-hover:bg-[#22A447] group-hover:text-white">
                          {categoryIcons[cat.slug]}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-heading text-xs font-bold text-[#111827] group-hover:text-[#14532D]">
                            {cat.name}
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-[11px] text-[#4B5563]">
                            {cat.description}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Right Spotlight Card */}
              <div className="relative col-span-4 flex flex-col justify-between overflow-hidden rounded-2xl bg-[#14532D] p-6 text-white shadow-md">
                <Image
                  src="/images/smart-irrigation.jpg"
                  alt="Smart irrigation engineering support"
                  fill
                  sizes="360px"
                  className="object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E3820] via-[#14532D]/90 to-[#14532D]/70" />

                <div className="relative">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#4ADE80] backdrop-blur-xs">
                    <Leaf className="h-3 w-3" />
                    Engineering Support
                  </span>
                  <h4 className="mt-4 font-heading text-xl font-extrabold leading-snug text-white">
                    Need System Sizing &amp; Hydraulics?
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-emerald-100/90">
                    Share your land area and water source details. Our team
                    pairs compatible pumps, filtration, valves, and emitters.
                  </p>
                </div>

                <div className="relative mt-6 space-y-2.5">
                  <Link
                    href="/contact?subject=System%20Design%20Enquiry"
                    onClick={() => setActiveMegaMenu(null)}
                    className="flex w-full items-center justify-between rounded-full bg-white py-2 pl-5 pr-2 text-xs font-bold text-[#14532D] shadow-sm hover:bg-[#F5F8F5] transition-colors"
                  >
                    <span>Request Technical Quote</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1B7F37] text-white">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                  <Link
                    href="/products"
                    onClick={() => setActiveMegaMenu(null)}
                    className="flex w-full items-center justify-center rounded-full border border-white/25 bg-white/10 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
                  >
                    Explore All 62 Products
                  </Link>
                </div>
              </div>
            </div>

            {/* Subtle Bottom Green Wave Accent */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#86EFAC] via-[#22A447] to-[#14532D]" />
          </div>
        </div>
      )}

      {/* Mega Menu: Solutions */}
      {activeMegaMenu === "solutions" && (
        <div className="hidden lg:block absolute left-0 right-0 top-full z-50 px-6 pt-2">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#DCE7DD] bg-white shadow-[0_24px_60px_rgba(20,83,45,0.16)]">
            <div className="grid grid-cols-12 gap-6 p-7">
              <div className="col-span-8">
                <div className="mb-4 flex items-center justify-between border-b border-[#EDF3EE] pb-3">
                  <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#1B7F37]">
                    <span className="h-[2px] w-6 bg-[#22A447]" />
                    <span>Integrated Irrigation Solutions</span>
                  </div>
                  <Link
                    href="/solutions"
                    onClick={() => setActiveMegaMenu(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F0F9F2] px-3.5 py-1.5 text-xs font-semibold text-[#14532D] hover:bg-[#14532D] hover:text-white transition-colors"
                  >
                    <span>Explore All Solutions</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  {solutions.map((sol, idx) => (
                    <Link
                      key={sol.slug}
                      href={`/solutions#${sol.slug}`}
                      onClick={() => setActiveMegaMenu(null)}
                      className="group relative flex items-stretch overflow-hidden rounded-2xl border border-[#E2EBE2] bg-white p-1.5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22A447]/65 hover:shadow-md"
                    >
                      {/* Left Rounded Photo with Curved White Cutout */}
                      <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-[#F5F8F5]">
                        <Image
                          src={sol.heroImage}
                          alt={sol.title}
                          fill
                          sizes="112px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <svg
                          viewBox="0 0 24 96"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 -right-px h-full w-4"
                        >
                          <path
                            d="M24,0 L12,0 C2,32 2,64 12,96 L24,96 Z"
                            fill="#FFFFFF"
                          />
                        </svg>
                        <span className="absolute left-1.5 top-1.5 rounded-full bg-[#14532D]/85 px-1.5 py-0.5 font-heading text-[9px] font-bold text-white">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Right Icon + Tag + Title + Short Desc */}
                      <div className="flex min-w-0 flex-1 flex-col justify-between px-3 py-1.5">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAF7ED] text-[#1B7F37] transition-colors group-hover:bg-[#22A447] group-hover:text-white">
                              {solutionIcons[sol.slug] ?? (
                                <Droplets className="h-3.5 w-3.5" />
                              )}
                            </span>
                            <span className="truncate text-[10px] font-bold uppercase tracking-wider text-[#168AAD]">
                              {sol.highlightTag}
                            </span>
                          </div>
                          <p className="mt-1.5 truncate font-heading text-sm font-bold text-[#111827] group-hover:text-[#14532D]">
                            {sol.title}
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-[11px] text-[#4B5563]">
                            {sol.shortDescription}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Right Spotlight Card */}
              <div className="relative col-span-4 flex flex-col justify-between overflow-hidden rounded-2xl bg-[#14532D] p-6 text-white shadow-md">
                <Image
                  src="/images/solutions/landscape.jpg"
                  alt="Completed smart water systems across South India"
                  fill
                  sizes="360px"
                  className="object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E3820] via-[#14532D]/90 to-[#14532D]/70" />

                <div className="relative">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#4ADE80] backdrop-blur-xs">
                    <Droplets className="h-3 w-3" />
                    Smart Water Systems
                  </span>
                  <h4 className="mt-4 font-heading text-xl font-extrabold leading-snug text-white">
                    Engineered for Water Efficiency
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-emerald-100/90">
                    From drip irrigation materials and pop-up turf sprinklers to
                    rainwater harvesting and automated smart controllers, our
                    team delivers turnkey execution across South India.
                  </p>
                </div>

                <div className="relative mt-6 space-y-2.5">
                  <Link
                    href="/projects"
                    onClick={() => setActiveMegaMenu(null)}
                    className="flex w-full items-center justify-between rounded-full bg-white py-2 pl-5 pr-2 text-xs font-bold text-[#14532D] shadow-sm hover:bg-[#F5F8F5] transition-colors"
                  >
                    <span>Explore 66+ Completed Projects</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1B7F37] text-white">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                  <Link
                    href="/contact?subject=Solution%20Consultation"
                    onClick={() => setActiveMegaMenu(null)}
                    className="flex w-full items-center justify-center rounded-full border border-white/25 bg-white/10 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
                  >
                    Schedule a Consultation
                  </Link>
                </div>
              </div>
            </div>

            {/* Subtle Bottom Green Wave Accent */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#86EFAC] via-[#22A447] to-[#14532D]" />
          </div>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E2EBE2] bg-white max-h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="space-y-1 px-4 py-4">
            <Link
              href="/"
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-[#1F2937] hover:bg-[#F5F8F5]"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-[#1F2937] hover:bg-[#F5F8F5]"
            >
              About Us
            </Link>

            {/* Mobile Products Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion(
                    mobileAccordion === "products" ? null : "products"
                  )
                }
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium text-[#1F2937] hover:bg-[#F5F8F5]"
              >
                <span>Products</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileAccordion === "products" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "products" && (
                <div className="ml-3 mt-1 space-y-1 border-l-2 border-[#E2EBE2] pl-3">
                  <Link
                    href="/products"
                    className="block py-1.5 text-sm font-semibold text-[#14532D]"
                  >
                    All Products
                  </Link>
                  {productCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/products?category=${cat.slug}`}
                      className="block py-1.5 text-sm text-[#4B5563] hover:text-[#14532D]"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Solutions Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion(
                    mobileAccordion === "solutions" ? null : "solutions"
                  )
                }
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium text-[#1F2937] hover:bg-[#F5F8F5]"
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileAccordion === "solutions" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "solutions" && (
                <div className="ml-3 mt-1 space-y-1 border-l-2 border-[#E2EBE2] pl-3">
                  <Link
                    href="/solutions"
                    className="block py-1.5 text-sm font-semibold text-[#14532D]"
                  >
                    All Solutions
                  </Link>
                  {solutions.map((sol) => (
                    <Link
                      key={sol.slug}
                      href={`/solutions#${sol.slug}`}
                      className="block py-1.5 text-sm text-[#4B5563] hover:text-[#14532D]"
                    >
                      {sol.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/projects"
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-[#1F2937] hover:bg-[#F5F8F5]"
            >
              Our Projects
            </Link>
            <Link
              href="/contact"
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-[#1F2937] hover:bg-[#F5F8F5]"
            >
              Contact Us
            </Link>

            <div className="pt-3">
              <Link
                href="/contact?subject=Quote%20Request"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1B7F37] px-4 py-3 text-sm font-semibold text-white"
              >
                Get in Touch
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
