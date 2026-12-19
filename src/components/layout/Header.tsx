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
  Trees,
  CloudRain,
  Mail,
  Phone,
  Globe,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { siteConfig } from "@/config/site";
import { productCategories, products } from "@/data/products";
import { solutions } from "@/data/solutions";

const categoryIcons: Record<string, React.ReactNode> = {
  sprinklers: <Droplets className="h-5 w-5" strokeWidth={1.6} />,
  "drip-systems": <Sprout className="h-5 w-5" strokeWidth={1.6} />,
  controllers: <Cpu className="h-5 w-5" strokeWidth={1.6} />,
  valves: <SlidersHorizontal className="h-5 w-5" strokeWidth={1.6} />,
  filters: <Filter className="h-5 w-5" strokeWidth={1.6} />,
  pumps: <Gauge className="h-5 w-5" strokeWidth={1.6} />,
  "pipes-fittings": <Wrench className="h-5 w-5" strokeWidth={1.6} />,
  "sensors-automation": <Radio className="h-5 w-5" strokeWidth={1.6} />,
};

const solutionIcons: Record<string, React.ReactNode> = {
  "agricultural-irrigation": <Sprout className="h-5 w-5" strokeWidth={1.6} />,
  "landscape-irrigation": <Trees className="h-5 w-5" strokeWidth={1.6} />,
  "drip-irrigation": <Droplets className="h-5 w-5" strokeWidth={1.6} />,
  "sprinkler-irrigation": <CloudRain className="h-5 w-5" strokeWidth={1.6} />,
  "smart-irrigation-systems": <Cpu className="h-5 w-5" strokeWidth={1.6} />,
  "water-management-solutions": <Gauge className="h-5 w-5" strokeWidth={1.6} />,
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
    return `relative inline-flex items-center gap-1 rounded-xs px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "font-semibold text-[#2F462F] after:absolute after:inset-x-3 after:bottom-0 after:h-[2px] after:bg-[#ECC95B]"
        : "text-[#4B5563] hover:bg-[#FAF8F2] hover:text-[#2F462F]"
    }`;
  };

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setActiveMegaMenu(null)}
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-300 ${
        scrolled
          ? "shadow-[0_6px_24px_rgba(29,45,27,0.08)]"
          : "border-b border-[#EFECE2]"
      }`}
    >
      {/* Tier 1: Warm Cream Top Utility Bar matching Reference Screenshot */}
      <div className="border-b border-[#EFECE2] bg-[#FAF8F2] text-xs text-[#5A6558]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          {/* Left: Welcome & Social Icons */}
          <div className="flex items-center gap-6">
            <span className="font-medium text-[#5A6558]">
              Welcome to {siteConfig.name}.
            </span>

            <div className="hidden sm:flex items-center gap-3.5 text-[#5A6558]">
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Design Irrigation on LinkedIn"
                className="hover:text-[#2F462F] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Design Irrigation on YouTube"
                className="hover:text-[#2F462F] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Design Irrigation on Instagram"
                className="hover:text-[#2F462F] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                </svg>
              </a>
              <a
                href={siteConfig.social.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Design Irrigation Updates"
                className="hover:text-[#2F462F] transition-colors"
              >
                <Globe className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Email, Phone & Search Icon */}
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-[#2F462F] transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-[#5C7A4D]" />
              <span>{siteConfig.contact.email}</span>
            </a>

            <a
              href="tel:+919688766107"
              className="inline-flex items-center gap-1.5 font-medium hover:text-[#2F462F] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#5C7A4D]" />
              <span>{siteConfig.contact.phone}</span>
            </a>

            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search products"
              className="inline-flex h-6 w-6 items-center justify-center rounded text-[#5A6558] hover:text-[#2F462F] transition-colors"
            >
              {searchOpen ? (
                <X className="h-3.5 w-3.5" />
              ) : (
                <Search className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Tier 2: Crisp White Main Navigation Bar (Centered Links + Right Logo on Desktop) */}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Mobile Logo (Left) + Desktop Spacer for Centered Nav Balance */}
        <div className="lg:hidden">
          <BrandLogo />
        </div>
        <div className="hidden lg:block w-44" aria-hidden="true" />

        {/* Desktop Centered Clean Text Navigation with Gold Underline */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          <Link href="/" className={navLinkClass("/")}>
            Home
          </Link>
          <Link href="/about" className={navLinkClass("/about")}>
            About Us
          </Link>

          {/* Products Dropdown Trigger + Anchored Hover Card */}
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
              className={`relative inline-flex items-center gap-1.5 rounded-xs px-3 py-2 text-sm font-medium transition-colors ${
                activeMegaMenu === "products"
                  ? "bg-[#FAF8F2] font-semibold text-[#2F462F]"
                  : pathname.startsWith("/products")
                  ? "font-semibold text-[#2F462F] after:absolute after:inset-x-3 after:bottom-0 after:h-[2px] after:bg-[#ECC95B]"
                  : "text-[#4B5563] hover:bg-[#FAF8F2] hover:text-[#2F462F]"
              }`}
            >
              Products
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  activeMegaMenu === "products" ? "rotate-180" : ""
                }`}
              />
            </button>

            {activeMegaMenu === "products" && (
              <div className="absolute left-0 top-full z-50 w-[370px] pt-1">
                <div className="overflow-hidden rounded-xs border border-[#E6E2D5] bg-white shadow-[0_18px_45px_rgba(29,45,27,0.12)]">
                  <div className="divide-y divide-[#F5F2E9] p-2.5">
                    {productCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/products?category=${cat.slug}`}
                        onClick={() => setActiveMegaMenu(null)}
                        className="group flex items-center gap-3.5 rounded-xs px-3 py-2.5 transition-colors hover:bg-[#FAF8F2]"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xs bg-[#FAF8F2] text-[#2F462F] transition-colors group-hover:bg-[#2F462F] group-hover:text-[#ECC95B]">
                          {categoryIcons[cat.slug]}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-heading text-sm font-semibold text-[#1D2D1B] group-hover:text-[#2F462F]">
                            {cat.name}
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-xs text-[#5A6558]">
                            {cat.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/products"
                    onClick={() => setActiveMegaMenu(null)}
                    className="flex items-center justify-between border-t border-[#E6E2D5] bg-[#FAF8F2] px-5 py-2.5 text-xs font-semibold text-[#2F462F] hover:bg-[#ECC95B] hover:text-[#1D2D1B] transition-colors"
                  >
                    <span>Explore All {products.length} Products</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Solutions Dropdown Trigger + Anchored Hover Card */}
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
              className={`relative inline-flex items-center gap-1.5 rounded-xs px-3 py-2 text-sm font-medium transition-colors ${
                activeMegaMenu === "solutions"
                  ? "bg-[#FAF8F2] font-semibold text-[#2F462F]"
                  : pathname.startsWith("/solutions")
                  ? "font-semibold text-[#2F462F] after:absolute after:inset-x-3 after:bottom-0 after:h-[2px] after:bg-[#ECC95B]"
                  : "text-[#4B5563] hover:bg-[#FAF8F2] hover:text-[#2F462F]"
              }`}
            >
              Solutions
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  activeMegaMenu === "solutions" ? "rotate-180" : ""
                }`}
              />
            </button>

            {activeMegaMenu === "solutions" && (
              <div className="absolute left-0 top-full z-50 w-[370px] pt-1">
                <div className="overflow-hidden rounded-xs border border-[#E6E2D5] bg-white shadow-[0_18px_45px_rgba(29,45,27,0.12)]">
                  <div className="divide-y divide-[#F5F2E9] p-2.5">
                    {solutions.map((sol) => (
                      <Link
                        key={sol.slug}
                        href={`/solutions#${sol.slug}`}
                        onClick={() => setActiveMegaMenu(null)}
                        className="group flex items-center gap-3.5 rounded-xs px-3 py-2.5 transition-colors hover:bg-[#FAF8F2]"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xs bg-[#FAF8F2] text-[#2F462F] transition-colors group-hover:bg-[#2F462F] group-hover:text-[#ECC95B]">
                          {solutionIcons[sol.slug] ?? (
                            <Droplets className="h-5 w-5" strokeWidth={1.6} />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-heading text-sm font-semibold text-[#1D2D1B] group-hover:text-[#2F462F]">
                            {sol.title}
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-xs text-[#5A6558]">
                            {sol.shortDescription}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/solutions"
                    onClick={() => setActiveMegaMenu(null)}
                    className="flex items-center justify-between border-t border-[#E6E2D5] bg-[#FAF8F2] px-5 py-2.5 text-xs font-semibold text-[#2F462F] hover:bg-[#ECC95B] hover:text-[#1D2D1B] transition-colors"
                  >
                    <span>Explore All Solutions</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link href="/projects" className={navLinkClass("/projects")}>
            Our Projects
          </Link>
          <Link href="/contact" className={navLinkClass("/contact")}>
            Contact Us
          </Link>
        </nav>

        {/* Desktop Right-Aligned Brand Logo + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5">
          <div className="hidden lg:block">
            <BrandLogo showTagline />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-md border border-[#E6E2D5] text-[#2F462F] hover:bg-[#FAF8F2]"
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
        <div className="border-t border-[#EFECE2] bg-[#FAF8F2] px-4 py-4 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <form onSubmit={handleSearchSubmit} className="relative flex gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A6558]" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search sprinklers, drip emitters, smart controllers, valves, pumps..."
                  className="w-full rounded-md border border-[#DFDACB] bg-white py-2.5 pl-10 pr-4 text-sm text-[#1F2937] placeholder:text-gray-400 focus:border-[#ECC95B] focus:outline-none focus:ring-2 focus:ring-[#ECC95B]/30"
                />
              </div>
              <button
                type="submit"
                className="rounded-md bg-[#ECC95B] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#1D2D1B] hover:bg-[#F5D673] transition-colors"
              >
                Search
              </button>
            </form>

            {searchResults.length > 0 && (
              <div className="mt-3 rounded-lg border border-[#E6E2D5] bg-white divide-y divide-[#F3F0E6] shadow-md">
                {searchResults.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between px-4 py-2.5 hover:bg-[#FAF8F2] transition-colors"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#2F462F]">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#5A6558]">
                        {product.categoryName}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#C89D28]" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#EFECE2] bg-white max-h-[calc(100vh-7rem)] overflow-y-auto">
          <div className="space-y-1 px-4 py-4">
            <Link
              href="/"
              className="block rounded-md px-3 py-2.5 text-base font-medium text-[#2F462F] hover:bg-[#FAF8F2]"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block rounded-md px-3 py-2.5 text-base font-medium text-[#2F462F] hover:bg-[#FAF8F2]"
            >
              About Us
            </Link>

            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion(
                    mobileAccordion === "products" ? null : "products"
                  )
                }
                className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-base font-medium text-[#2F462F] hover:bg-[#FAF8F2]"
              >
                <span>Products</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileAccordion === "products" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "products" && (
                <div className="ml-3 mt-1 space-y-1 border-l-2 border-[#ECC95B] pl-3">
                  <Link
                    href="/products"
                    className="block py-1.5 text-sm font-semibold text-[#2F462F]"
                  >
                    All Products
                  </Link>
                  {productCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/products?category=${cat.slug}`}
                      className="block py-1.5 text-sm text-[#5A6558] hover:text-[#2F462F]"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion(
                    mobileAccordion === "solutions" ? null : "solutions"
                  )
                }
                className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-base font-medium text-[#2F462F] hover:bg-[#FAF8F2]"
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileAccordion === "solutions" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "solutions" && (
                <div className="ml-3 mt-1 space-y-1 border-l-2 border-[#ECC95B] pl-3">
                  <Link
                    href="/solutions"
                    className="block py-1.5 text-sm font-semibold text-[#2F462F]"
                  >
                    All Solutions
                  </Link>
                  {solutions.map((sol) => (
                    <Link
                      key={sol.slug}
                      href={`/solutions#${sol.slug}`}
                      className="block py-1.5 text-sm text-[#5A6558] hover:text-[#2F462F]"
                    >
                      {sol.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/projects"
              className="block rounded-md px-3 py-2.5 text-base font-medium text-[#2F462F] hover:bg-[#FAF8F2]"
            >
              Our Projects
            </Link>
            <Link
              href="/contact"
              className="block rounded-md px-3 py-2.5 text-base font-medium text-[#2F462F] hover:bg-[#FAF8F2]"
            >
              Contact Us
            </Link>

            <div className="pt-3">
              <Link
                href="/contact?subject=Quote%20Request"
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#ECC95B] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-[#1D2D1B]"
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
