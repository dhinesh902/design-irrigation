"use client";

import { useState, useEffect, useRef } from "react";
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
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { productCategories, products } from "@/data/products";
import { solutions } from "@/data/solutions";
import { industries } from "@/data/industries";

const categoryIcons: Record<string, React.ReactNode> = {
  sprinklers: <Droplets className="h-4 w-4 text-[#168AAD]" />,
  "drip-systems": <Sprout className="h-4 w-4 text-[#22A447]" />,
  controllers: <Cpu className="h-4 w-4 text-[#14532D]" />,
  valves: <SlidersHorizontal className="h-4 w-4 text-[#168AAD]" />,
  filters: <Filter className="h-4 w-4 text-[#14532D]" />,
  pumps: <Gauge className="h-4 w-4 text-[#168AAD]" />,
  "pipes-fittings": <Wrench className="h-4 w-4 text-[#22A447]" />,
  "sensors-automation": <Radio className="h-4 w-4 text-[#168AAD]" />,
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

  const navLinkClass = (href: string) =>
    `inline-flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors rounded-md ${
      pathname === href
        ? "text-[#14532D] bg-[#F5F8F5]"
        : "text-[#1F2937] hover:text-[#14532D] hover:bg-[#F5F8F5]/70"
    }`;

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setActiveMegaMenu(null)}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E2EBE2]"
          : "bg-white border-b border-[#E2EBE2]/80"
      }`}
    >
      {/* Top utility strip */}
      <div className="hidden lg:block bg-[#14532D] text-white text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5">
          <p className="text-emerald-100/90">
            Precision Water Engineering for Agriculture, Commercial Turf & Smart
            Landscapes
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/resources"
              className="text-emerald-100 hover:text-white transition-colors"
            >
              Technical Guides & Catalogues
            </Link>
            <span className="text-emerald-400/50">|</span>
            <Link
              href="/contact"
              className="text-emerald-100 hover:text-white transition-colors"
            >
              Request Engineering Consultation
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo showTagline />

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1"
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
              className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors rounded-md ${
                pathname.startsWith("/products") ||
                activeMegaMenu === "products"
                  ? "text-[#14532D] bg-[#F5F8F5]"
                  : "text-[#1F2937] hover:text-[#14532D] hover:bg-[#F5F8F5]/70"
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
              className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors rounded-md ${
                pathname.startsWith("/solutions") ||
                activeMegaMenu === "solutions"
                  ? "text-[#14532D] bg-[#F5F8F5]"
                  : "text-[#1F2937] hover:text-[#14532D] hover:bg-[#F5F8F5]/70"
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

          <Link href="/industries" className={navLinkClass("/industries")}>
            Industries
          </Link>
          <Link href="/resources" className={navLinkClass("/resources")}>
            Resources
          </Link>
          <Link href="/contact" className={navLinkClass("/contact")}>
            Contact Us
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search products"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2EBE2] bg-white text-[#1F2937] hover:border-[#14532D] hover:text-[#14532D] transition-colors"
          >
            {searchOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Search className="h-4 w-4" />
            )}
          </button>

          <Link
            href="/contact?subject=Quote%20Request"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0F3F22] transition-colors"
          >
            Get a Quote
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#E2EBE2] text-[#1F2937] hover:bg-[#F5F8F5]"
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
                  className="w-full rounded-lg border border-[#D1DFD3] bg-white py-2.5 pl-10 pr-4 text-sm text-[#1F2937] placeholder:text-gray-400 focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#22A447]/20"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F3F22] transition-colors"
              >
                Search
              </button>
            </form>

            {searchResults.length > 0 && (
              <div className="mt-3 rounded-lg border border-[#E2EBE2] bg-white divide-y divide-[#F0F5F0] shadow-md">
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
        <div className="hidden lg:block absolute left-0 right-0 top-full border-t border-[#E2EBE2] bg-white shadow-xl">
          <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8">
            <div className="col-span-8">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#168AAD]">
                  Product Categories
                </h3>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:text-[#22A447]"
                >
                  View Full Product Catalog
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {productCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/products?category=${cat.slug}`}
                    className="group flex items-start gap-3 rounded-lg border border-transparent p-3 hover:border-[#E2EBE2] hover:bg-[#F5F8F5] transition-all"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#F5F8F5] group-hover:bg-white transition-colors">
                      {categoryIcons[cat.slug]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#14532D] group-hover:text-[#22A447] transition-colors">
                        {cat.name}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-[#4B5563]">
                        {cat.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="col-span-4 rounded-xl bg-[#F5F8F5] p-6 flex flex-col justify-between border border-[#E2EBE2]">
              <div>
                <span className="inline-block rounded-full bg-[#14532D]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#14532D]">
                  Engineering Support
                </span>
                <h4 className="mt-3 font-heading text-lg font-bold text-[#14532D]">
                  Need System Sizing & Hydraulics?
                </h4>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                  Share your site plan and water source details. Our team helps
                  pair compatible pumps, filtration, valves, and emitters.
                </p>
              </div>
              <div className="mt-5 flex flex-col gap-2">
                <Link
                  href="/contact?subject=System%20Design%20Enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0F3F22] transition-colors"
                >
                  Request Technical Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/resources"
                  className="inline-flex items-center justify-center rounded-lg border border-[#D1DFD3] bg-white px-4 py-2 text-xs font-semibold text-[#14532D] hover:border-[#14532D] transition-colors"
                >
                  Browse Catalogues & Guides
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mega Menu: Solutions */}
      {activeMegaMenu === "solutions" && (
        <div className="hidden lg:block absolute left-0 right-0 top-full border-t border-[#E2EBE2] bg-white shadow-xl">
          <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8">
            <div className="col-span-8">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#168AAD]">
                  Integrated Irrigation Solutions
                </h3>
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:text-[#22A447]"
                >
                  Explore All Solutions
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {solutions.map((sol) => (
                  <Link
                    key={sol.slug}
                    href={`/solutions#${sol.slug}`}
                    className="group rounded-lg border border-transparent p-3.5 hover:border-[#E2EBE2] hover:bg-[#F5F8F5] transition-all"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#168AAD]">
                      {sol.highlightTag}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#14532D] group-hover:text-[#22A447] transition-colors">
                      {sol.title}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-[#4B5563]">
                      {sol.shortDescription}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="col-span-4 rounded-xl bg-[#14532D] p-6 text-white flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-100">
                  Industries We Serve
                </span>
                <h4 className="mt-3 font-heading text-lg font-bold">
                  Tailored by Sector
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-emerald-100/90">
                  {industries.map((ind) => (
                    <li key={ind.slug}>
                      <Link
                        href={`/industries/${ind.slug}`}
                        className="inline-flex items-center gap-2 hover:text-white transition-colors"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#22A447]" />
                        {ind.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/industries"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-200 hover:text-white"
              >
                View All Industries
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E2EBE2] bg-white max-h-[calc(100vh-4.5rem)] overflow-y-auto">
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
              href="/industries"
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-[#1F2937] hover:bg-[#F5F8F5]"
            >
              Industries
            </Link>
            <Link
              href="/resources"
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-[#1F2937] hover:bg-[#F5F8F5]"
            >
              Resources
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
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#14532D] px-4 py-3 text-sm font-semibold text-white"
              >
                Get a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
