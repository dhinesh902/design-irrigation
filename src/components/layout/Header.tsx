"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Menu, Search, X, ArrowRight, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { siteConfig } from "@/config/site";
import {
  getDivisionBySlug,
  headerDivisionLinks,
  type DivisionSlug,
} from "@/data/divisions";
import {
  getProductBySlug,
  productCategories,
  products,
  type Product,
} from "@/data/products";
import { solutions } from "@/data/solutions";

type MegaMenuKey = "products" | "solutions" | "blog";

interface MegaColumn {
  heading: string;
  links: { label: string; href: string }[];
}

const megaMenusByKey: Record<"products" | "solutions", MegaColumn[]> = {
  products: [
    {
      heading: "Sprinklers & Drip",
      links: [
        { label: "Sprinklers Range", href: "/products?category=sprinklers" },
        {
          label: "Drip Irrigation Systems",
          href: "/products?category=drip-systems",
        },
        {
          label: "DI-Pro Gear-Driven Turf Rotor",
          href: "/products/di-pro-rotor-series",
        },
        {
          label: "DI-MultiStream Rotary Nozzle",
          href: "/products/di-rotary-spray-nozzle",
        },
        {
          label: "DI-Flow PC Inline Dripline",
          href: "/products/di-pc-inline-dripline",
        },
        {
          label: "DI-RootZone Micro Emitter Assembly",
          href: "/products/di-micro-emitter-manifold",
        },
      ],
    },
    {
      heading: "Controllers & Sensors",
      links: [
        {
          label: "Irrigation Controllers",
          href: "/products?category=controllers",
        },
        {
          label: "Sensors & Automation",
          href: "/products?category=sensors-automation",
        },
        {
          label: "DI-ClimaSmart Wi-Fi Controller",
          href: "/products/di-smart-wifi-controller",
        },
        {
          label: "DI-Grid Two-Wire Decoder Controller",
          href: "/products/di-central-decoder-controller",
        },
        {
          label: "DI-Sense Soil Moisture & Rain Suite",
          href: "/products/di-rain-soil-sensor-kit",
        },
        {
          label: "DI-Telemetry Wireless Field Node",
          href: "/products/di-lora-telemetry-node",
        },
      ],
    },
    {
      heading: "Valves, Filters & Pumps",
      links: [
        { label: "Valves", href: "/products?category=valves" },
        { label: "Filters", href: "/products?category=filters" },
        { label: "Pumps", href: "/products?category=pumps" },
        {
          label: "Pipes & Fittings",
          href: "/products?category=pipes-fittings",
        },
        {
          label: "DI-Shield Disc & Screen Filter",
          href: "/products/di-disc-screen-filter",
        },
        {
          label: "DI-Boost Vertical Multistage Pump",
          href: "/products/di-multistage-booster-pump",
        },
      ],
    },
    {
      heading: "Catalog & Support",
      links: [
        {
          label: `Explore All ${products.length} Products`,
          href: "/products",
        },
        { label: "Where to Buy & Offices", href: "/where-to-buy" },
        {
          label: "Request Product BOQ",
          href: "/contact?subject=Product%20BOQ%20Request",
        },
        { label: "Technical FAQs", href: "/faqs" },
      ],
    },
  ],
  solutions: [
    {
      heading: "Field & Drip Systems",
      links: [
        {
          label: "Agricultural Irrigation",
          href: "/solutions#agricultural-irrigation",
        },
        { label: "Drip Irrigation", href: "/solutions#drip-irrigation" },
        {
          label: "Agricultural Division Overview",
          href: "/divisions/agricultural-irrigation",
        },
        {
          label: "DI-Vortex Hydrocyclone Separator",
          href: "/products/di-hydrocyclone-separator",
        },
      ],
    },
    {
      heading: "Landscape & Golf",
      links: [
        {
          label: "Landscape Irrigation",
          href: "/solutions#landscape-irrigation",
        },
        {
          label: "Sprinkler Irrigation",
          href: "/solutions#sprinkler-irrigation",
        },
        {
          label: "Golf Irrigation Division",
          href: "/divisions/golf-irrigation",
        },
        {
          label: "Landscape Lighting Integration",
          href: "/divisions/landscape-lighting",
        },
      ],
    },
    {
      heading: "Smart Control & Hydraulics",
      links: [
        {
          label: "Smart Irrigation Systems",
          href: "/solutions#smart-irrigation-systems",
        },
        {
          label: "Water Management Solutions",
          href: "/solutions#water-management-solutions",
        },
        {
          label: "DI-ClimaSmart Wi-Fi Controller",
          href: "/products/di-smart-wifi-controller",
        },
        {
          label: "DI-Hydra Electric Solenoid Valve",
          href: "/products/di-solenoid-control-valve",
        },
      ],
    },
    {
      heading: "Resources & Consultation",
      links: [
        { label: "All Irrigation Solutions", href: "/solutions" },
        { label: "Completed Projects Showcase", href: "/projects" },
        { label: "Where to Buy & Branches", href: "/where-to-buy" },
        {
          label: "Book a Site Survey",
          href: "/contact?subject=Free%20Site%20Survey",
        },
      ],
    },
  ],
};

const divisionExtraColumns: Record<
  DivisionSlug,
  {
    innovations: { label: string; href: string }[];
    resources: { label: string; href: string }[];
    support: { label: string; href: string }[];
  }
> = {
  "landscape-irrigation": {
    innovations: [
      {
        label: "Landscape Division Overview",
        href: "/divisions/landscape-irrigation",
      },
      {
        label: "Matched-Precipitation Zoning",
        href: "/solutions#landscape-irrigation",
      },
      {
        label: "Smart Weather Automation",
        href: "/solutions#smart-irrigation-systems",
      },
      {
        label: "Sprinkler Irrigation Systems",
        href: "/solutions#sprinkler-irrigation",
      },
    ],
    resources: [
      {
        label: "Sprinklers & Nozzles Catalog",
        href: "/products?category=sprinklers",
      },
      {
        label: "Smart Controllers Catalog",
        href: "/products?category=controllers",
      },
      { label: "Completed Campus Projects", href: "/projects" },
      { label: "Irrigation Blog & Guides", href: "/blog" },
      { label: "Technical FAQs", href: "/faqs" },
    ],
    support: [
      {
        label: "Contact Landscape Sales",
        href: "/contact?subject=Landscape%20Irrigation%20Enquiry",
      },
      { label: "Where to Buy & Branches", href: "/where-to-buy" },
      { label: "Trusted Brands", href: "/brands" },
      { label: "About Design Irrigation", href: "/about" },
    ],
  },
  "landscape-lighting": {
    innovations: [
      {
        label: "Landscape Lighting Overview",
        href: "/divisions/landscape-lighting",
      },
      {
        label: "Architectural Fountain Integration",
        href: "/brands",
      },
      {
        label: "Landscape Irrigation Coordination",
        href: "/divisions/landscape-irrigation",
      },
      {
        label: "Water Feature Solutions",
        href: "/solutions#water-management-solutions",
      },
    ],
    resources: [
      {
        label: "Controllers & Automation",
        href: "/products?category=controllers",
      },
      {
        label: "Valves & Manifold Assemblies",
        href: "/products?category=valves",
      },
      { label: "Completed Hospitality Projects", href: "/projects" },
      { label: "Engineering Blog", href: "/blog" },
    ],
    support: [
      {
        label: "Contact Lighting & Water Team",
        href: "/contact?subject=Landscape%20Lighting%20Enquiry",
      },
      { label: "Where to Buy & Offices", href: "/where-to-buy" },
      { label: "PEM Fountains Canada Info", href: "/brands" },
      { label: "Technical FAQs", href: "/faqs" },
    ],
  },
  "golf-irrigation": {
    innovations: [
      { label: "Golf Division Overview", href: "/divisions/golf-irrigation" },
      {
        label: "Two-Wire Decoder Control",
        href: "/solutions#smart-irrigation-systems",
      },
      {
        label: "High-Throw Turf Sprinklers",
        href: "/solutions#sprinkler-irrigation",
      },
      {
        label: "Booster Station Hydraulics",
        href: "/solutions#water-management-solutions",
      },
    ],
    resources: [
      {
        label: "Central Decoder Controllers",
        href: "/products?category=controllers",
      },
      {
        label: "Sports & Turf Sprinklers",
        href: "/products?category=sprinklers",
      },
      {
        label: "Sensors & Automation",
        href: "/products?category=sensors-automation",
      },
      { label: "Completed Turf Projects", href: "/projects" },
      { label: "Technical FAQs", href: "/faqs" },
    ],
    support: [
      {
        label: "Contact Golf Specialist",
        href: "/contact?subject=Golf%20Irrigation%20Projects",
      },
      { label: "Where to Buy & Branches", href: "/where-to-buy" },
      { label: "Authorized Partner Brands", href: "/brands" },
      {
        label: "Request Golf Site Study",
        href: "/contact?subject=Golf%20Site%20Study",
      },
    ],
  },
  "agricultural-irrigation": {
    innovations: [
      {
        label: "Agriculture Division Overview",
        href: "/divisions/agricultural-irrigation",
      },
      {
        label: "Precision Root-Zone Drip",
        href: "/solutions#drip-irrigation",
      },
      {
        label: "Broadacre Agricultural Systems",
        href: "/solutions#agricultural-irrigation",
      },
      {
        label: "Pumping & Filtration Headworks",
        href: "/solutions#water-management-solutions",
      },
    ],
    resources: [
      {
        label: "Drip Irrigation Systems",
        href: "/products?category=drip-systems",
      },
      {
        label: "Filtration & Sand Separators",
        href: "/products?category=filters",
      },
      { label: "Agricultural Pump Units", href: "/products?category=pumps" },
      { label: "Completed Estate Projects", href: "/projects" },
      { label: "Field Hydraulics Blog", href: "/blog" },
    ],
    support: [
      {
        label: "Contact Agriculture Sales",
        href: "/contact?subject=Agricultural%20Irrigation%20Enquiry",
      },
      { label: "Where to Buy & Offices", href: "/where-to-buy" },
      {
        label: "Request Farm Survey & BOQ",
        href: "/contact?subject=Farm%20Survey%20Request",
      },
      { label: "South India Branch Locations", href: "/where-to-buy#office-locations" },
    ],
  },
};

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [activeMegaMenu, setActiveMegaMenu] = useState<
    "products" | "solutions" | null
  >(null);
  const [activeTopDivision, setActiveTopDivision] =
    useState<DivisionSlug | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<MegaMenuKey | null>(
    null
  );
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchContainerRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setActiveMegaMenu(null);
    setActiveTopDivision(null);
    setMobileMenuOpen(false);
    setSearchFocused(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMegaMenu(null);
        setActiveTopDivision(null);
        setSearchFocused(false);
        setMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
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
    setSearchFocused(false);
    setMobileMenuOpen(false);
    if (trimmed) {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/products");
    }
  };

  const navLinkClass = (href: string, matchPrefix = false) => {
    const isActive = matchPrefix
      ? pathname === href || pathname.startsWith(`${href}/`)
      : pathname === href;
    return `relative inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xs px-2.5 py-2 font-heading text-[11px] font-bold uppercase tracking-[0.09em] transition-colors xl:px-3 xl:text-xs ${isActive
        ? "text-[#8BCBC1] after:absolute after:inset-x-2.5 after:bottom-0 after:h-[2px] after:bg-[#269A91]"
        : "text-white/90 hover:text-[#8BCBC1]"
      }`;
  };

  const activeMegaColumns = activeMegaMenu
    ? megaMenusByKey[activeMegaMenu]
    : null;

  const activeDivisionObj = activeTopDivision
    ? getDivisionBySlug(activeTopDivision)
    : undefined;

  const activeDivisionProducts: Product[] = activeDivisionObj
    ? activeDivisionObj.recommendedProductSlugs
        .map((s) => getProductBySlug(s))
        .filter((p): p is Product => Boolean(p))
    : [];

  const activeDivisionColumns: MegaColumn[] | null =
    activeDivisionObj && activeTopDivision
      ? [
          {
            heading: `${activeDivisionObj.title} Products`,
            links: activeDivisionProducts.map((product) => ({
              label: product.name,
              href: `/products/${product.slug}`,
            })),
          },
          {
            heading: `${activeDivisionObj.title} Innovations`,
            links: divisionExtraColumns[activeTopDivision].innovations,
          },
          {
            heading: `${activeDivisionObj.title} Resources`,
            links: divisionExtraColumns[activeTopDivision].resources,
          },
          {
            heading: `${activeDivisionObj.title} Support`,
            links: divisionExtraColumns[activeTopDivision].support,
          },
        ]
      : null;

  const closeAllDropdowns = () => {
    setActiveMegaMenu(null);
    setActiveTopDivision(null);
  };

  return (
    <header
      ref={headerRef}
      onMouseLeave={closeAllDropdowns}
      className={`sticky top-0 z-50 w-full bg-[#123C46] text-white transition-shadow duration-300 ${scrolled
          ? "shadow-[0_8px_28px_rgba(18,60,70,0.28)]"
          : "border-b border-white/10"
        }`}
    >
      {/* Tier 1: Top Utility Strip + Hover Division Product Cards (Secondary #176B70) */}
      <div className="relative border-b border-white/15 bg-[#176B70] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:px-6 lg:px-8">
          <nav
            aria-label="Business Divisions"
            className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[11px] font-medium uppercase tracking-[0.09em] sm:gap-x-6"
          >
            {headerDivisionLinks.map((item) => {
              const isActive = pathname === item.href;
              const isHovered =
                Boolean(item.divisionSlug) &&
                activeTopDivision === item.divisionSlug;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => {
                    setActiveMegaMenu(null);
                    setActiveTopDivision(item.divisionSlug ?? null);
                  }}
                  onClick={closeAllDropdowns}
                  className={`shrink-0 whitespace-nowrap transition-colors ${isActive || isHovered
                      ? "font-bold text-[#8BCBC1] underline decoration-[#269A91] underline-offset-4"
                      : "text-white/85 hover:text-[#8BCBC1]"
                    }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Compact Right Utility: Phone + Stylish Inline Search Pill */}
          <div className="flex shrink-0 items-center gap-3.5">
            <a
              href="tel:+919688766107"
              className="hidden xl:inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-white/85 transition-colors hover:text-[#8BCBC1]"
            >
              <Phone className="h-3.5 w-3.5 text-[#8BCBC1]" />
              <span>{siteConfig.contact.phone}</span>
            </a>

            {/* Stylish Always-Visible Inline Search Bar (Desktop/Tablet) */}
            <div ref={searchContainerRef} className="relative hidden sm:block">
              <form
                onSubmit={handleSearchSubmit}
                className={`group flex h-8 w-56 items-center gap-1.5 rounded-full border pl-3 pr-1 transition-all duration-200 md:w-64 lg:w-72 ${searchFocused
                    ? "border-[#269A91] bg-white text-[#123C46] shadow-[0_6px_20px_rgba(18,60,70,0.3)]"
                    : "border-[#8BCBC1]/45 bg-[#123C46]/45 text-white hover:border-[#8BCBC1]/80 hover:bg-[#123C46]/65"
                  }`}
              >
                <Search
                  className={`h-3.5 w-3.5 shrink-0 transition-colors ${searchFocused ? "text-[#176B70]" : "text-[#8BCBC1]"
                    }`}
                  strokeWidth={2.2}
                />
                <input
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (!searchFocused) setSearchFocused(true);
                  }}
                  aria-label="Search irrigation products"
                  placeholder="Search products, valves..."
                  className={`min-w-0 flex-1 bg-transparent text-xs focus:outline-none ${searchFocused
                      ? "text-[#123C46] placeholder:text-[#3E626A]"
                      : "text-white placeholder:text-white/70"
                    }`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search query"
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors ${searchFocused
                        ? "text-[#3E626A] hover:bg-[#E8F5F1] hover:text-[#123C46]"
                        : "text-white/75 hover:text-white"
                      }`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
                <button
                  type="submit"
                  aria-label="Submit search"
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors ${searchFocused
                      ? "bg-[#176B70] text-white hover:bg-[#123C46]"
                      : "bg-[#269A91] text-white hover:bg-white hover:text-[#123C46]"
                    }`}
                >
                  <ArrowRight className="h-3 w-3" strokeWidth={2.4} />
                </button>
              </form>

              {/* Floating Instant Results Popover */}
              {searchFocused && searchQuery.trim().length > 1 && (
                <div className="absolute right-0 top-full z-[70] mt-2 w-80 overflow-hidden rounded-2xl border border-[#8BCBC1] bg-white text-[#123C46] shadow-[0_20px_50px_rgba(18,60,70,0.28)]">
                  {searchResults.length > 0 ? (
                    <>
                      <div className="border-b border-[#8BCBC1] bg-[#E8F5F1] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#3E626A]">
                        Matching Products
                      </div>
                      <div className="divide-y divide-[#8BCBC1]">
                        {searchResults.map((product) => (
                          <Link
                            key={product.id}
                            href={`/products/${product.slug}`}
                            onClick={() => setSearchFocused(false)}
                            className="flex items-center justify-between gap-2 px-4 py-2.5 transition-colors hover:bg-[#E8F5F1]"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-xs font-bold text-[#123C46]">
                                {product.name}
                              </p>
                              <p className="truncate text-[11px] text-[#3E626A]">
                                {product.categoryName}
                              </p>
                            </div>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#176B70]" />
                          </Link>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="flex w-full items-center justify-between bg-[#123C46] px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-[#8BCBC1] transition-colors hover:bg-[#176B70] hover:text-white"
                      >
                        <span>View all results for &ldquo;{searchQuery.trim()}&rdquo;</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </>
                  ) : (
                    <div className="px-4 py-4 text-center text-xs text-[#3E626A]">
                      No matching products found. Press Enter to browse catalog.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tier 1 Division Hover Mega Card (Exact 4-Column Text Layout Matching Products Hover Card) */}
        {activeDivisionColumns && (
          <div className="hidden lg:block absolute inset-x-0 top-full z-[65] border-t border-white/15 bg-[#123C46] text-white shadow-[0_24px_55px_rgba(18,60,70,0.45)]">
            <div className="mx-auto max-w-7xl px-6 py-9 lg:px-8">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {activeDivisionColumns.map((column) => (
                  <div key={column.heading}>
                    <h3 className="border-b border-white/55 pb-2.5 font-heading text-xs font-extrabold uppercase tracking-[0.12em] text-white">
                      {column.heading}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {column.links.map((link) => (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            onClick={closeAllDropdowns}
                            className="inline-block text-[13px] font-normal text-white/85 transition-colors hover:text-[#8BCBC1]"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Tier 2: Bold Uppercase Navigation Bar (With Blog & Brands Menu) */}
      <div
        onMouseEnter={() => setActiveTopDivision(null)}
        className="relative mx-auto flex min-h-[74px] max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:px-6 lg:px-8"
      >
        {/* Mobile Logo (Left) */}
        <div className="lg:hidden">
          <BrandLogo variant="light" />
        </div>

        {/* Desktop Main Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex flex-1 flex-wrap items-center gap-x-1 gap-y-1 xl:gap-x-2"
        >
          <Link
            href="/"
            onMouseEnter={() => setActiveMegaMenu(null)}
            className={navLinkClass("/")}
          >
            Home
          </Link>
          <Link
            href="/about"
            onMouseEnter={() => setActiveMegaMenu(null)}
            className={navLinkClass("/about")}
          >
            About Us
          </Link>

          {/* Products Menu Trigger (Opens Full-Width 4-Column Dark Mega Menu) */}
          <div
            onMouseEnter={() => setActiveMegaMenu("products")}
            className="relative"
          >
            <div
              className={`relative inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded-xs px-2.5 py-2 font-heading text-[11px] font-bold uppercase tracking-[0.09em] transition-colors xl:px-3 xl:text-xs ${activeMegaMenu === "products" ||
                  pathname.startsWith("/products")
                  ? "text-[#8BCBC1] after:absolute after:inset-x-2.5 after:bottom-0 after:h-[2px] after:bg-[#269A91]"
                  : "text-white/90 hover:text-[#8BCBC1]"
                }`}
            >
              <Link href="/products" onClick={() => setActiveMegaMenu(null)}>
                Products
              </Link>
              <button
                type="button"
                aria-label="Toggle Products mega menu"
                aria-expanded={activeMegaMenu === "products"}
                onClick={() =>
                  setActiveMegaMenu(
                    activeMegaMenu === "products" ? null : "products"
                  )
                }
                className="ml-0.5 inline-flex items-center justify-center rounded p-0.5"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${activeMegaMenu === "products" ? "rotate-180" : ""
                    }`}
                />
              </button>
            </div>
          </div>

          {/* Solutions Menu Trigger (Opens Full-Width 4-Column Dark Mega Menu) */}
          <div
            onMouseEnter={() => setActiveMegaMenu("solutions")}
            className="relative"
          >
            <div
              className={`relative inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded-xs px-2.5 py-2 font-heading text-[11px] font-bold uppercase tracking-[0.09em] transition-colors xl:px-3 xl:text-xs ${activeMegaMenu === "solutions" ||
                  pathname.startsWith("/solutions")
                  ? "text-[#8BCBC1] after:absolute after:inset-x-2.5 after:bottom-0 after:h-[2px] after:bg-[#269A91]"
                  : "text-white/90 hover:text-[#8BCBC1]"
                }`}
            >
              <Link href="/solutions" onClick={() => setActiveMegaMenu(null)}>
                Solutions
              </Link>
              <button
                type="button"
                aria-label="Toggle Solutions mega menu"
                aria-expanded={activeMegaMenu === "solutions"}
                onClick={() =>
                  setActiveMegaMenu(
                    activeMegaMenu === "solutions" ? null : "solutions"
                  )
                }
                className="ml-0.5 inline-flex items-center justify-center rounded p-0.5"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${activeMegaMenu === "solutions" ? "rotate-180" : ""
                    }`}
                />
              </button>
            </div>
          </div>

          <Link
            href="/projects"
            onMouseEnter={() => setActiveMegaMenu(null)}
            className={navLinkClass("/projects", true)}
          >
            Our Projects
          </Link>

          <Link
            href="/blog"
            onMouseEnter={() => setActiveMegaMenu(null)}
            className={navLinkClass("/blog", true)}
          >
            Blog
          </Link>

          <Link
            href="/brands"
            onMouseEnter={() => setActiveMegaMenu(null)}
            className={navLinkClass("/brands")}
          >
            Brands
          </Link>

          <Link
            href="/where-to-buy"
            onMouseEnter={() => setActiveMegaMenu(null)}
            className={navLinkClass("/where-to-buy")}
          >
            Where to Buy
          </Link>

          <Link
            href="/contact"
            onMouseEnter={() => setActiveMegaMenu(null)}
            className={navLinkClass("/contact")}
          >
            Contact Us
          </Link>
        </nav>

        {/* Desktop Right-Aligned Light Brand Logo + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-2.5">
          <div className="hidden lg:block">
            <BrandLogo variant="light" showTagline />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-md border border-white/25 text-white hover:bg-white/10"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Unified Full-Width 4-Column Dark Mega Menu (Products & Solutions) */}
      {activeMegaColumns && (
        <div className="hidden lg:block absolute inset-x-0 top-full z-50 border-t border-white/15 bg-[#123C46] text-white shadow-[0_24px_55px_rgba(18,60,70,0.45)]">
          <div className="mx-auto max-w-7xl px-6 py-9 lg:px-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {activeMegaColumns.map((column) => (
                <div key={column.heading}>
                  <h3 className="border-b border-white/55 pb-2.5 font-heading text-xs font-extrabold uppercase tracking-[0.12em] text-white">
                    {column.heading}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          onClick={() => setActiveMegaMenu(null)}
                          className="inline-block text-[13px] font-normal text-white/85 transition-colors hover:text-[#8BCBC1]"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#123C46] text-white max-h-[calc(100vh-7rem)] overflow-y-auto">
          <div className="space-y-1 px-4 py-4">
            {/* Stylish Mobile Search Pill */}
            <form
              onSubmit={handleSearchSubmit}
              className="mb-3 flex items-center gap-2 rounded-full border border-[#269A91]/55 bg-white/10 p-1 pl-3.5 sm:hidden"
            >
              <Search className="h-4 w-4 shrink-0 text-[#8BCBC1]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, valves..."
                className="min-w-0 flex-1 bg-transparent text-xs text-white placeholder:text-white/70 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#269A91] text-white"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>

            <Link
              href="/"
              className="block rounded-md px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:text-[#8BCBC1]"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block rounded-md px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:text-[#8BCBC1]"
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
                className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10"
              >
                <span>Products</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileAccordion === "products" ? "rotate-180" : ""
                    }`}
                />
              </button>
              {mobileAccordion === "products" && (
                <div className="ml-3 mt-1 space-y-1 border-l-2 border-[#269A91] pl-3">
                  <Link
                    href="/products"
                    className="block py-1.5 text-sm font-semibold text-[#8BCBC1]"
                  >
                    All Products
                  </Link>
                  {productCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/products?category=${cat.slug}`}
                      className="block py-1.5 text-sm text-white/85 hover:text-[#8BCBC1]"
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
                className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10"
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileAccordion === "solutions" ? "rotate-180" : ""
                    }`}
                />
              </button>
              {mobileAccordion === "solutions" && (
                <div className="ml-3 mt-1 space-y-1 border-l-2 border-[#269A91] pl-3">
                  <Link
                    href="/solutions"
                    className="block py-1.5 text-sm font-semibold text-[#8BCBC1]"
                  >
                    All Solutions
                  </Link>
                  {solutions.map((sol) => (
                    <Link
                      key={sol.slug}
                      href={`/solutions#${sol.slug}`}
                      className="block py-1.5 text-sm text-white/85 hover:text-[#8BCBC1]"
                    >
                      {sol.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/projects"
              className="block rounded-md px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:text-[#8BCBC1]"
            >
              Our Projects
            </Link>

            <Link
              href="/blog"
              className="block rounded-md px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:text-[#8BCBC1]"
            >
              Blog
            </Link>

            <Link
              href="/brands"
              className="block rounded-md px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:text-[#8BCBC1]"
            >
              Brands
            </Link>

            <Link
              href="/where-to-buy"
              className="block rounded-md px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:text-[#8BCBC1]"
            >
              Where to Buy
            </Link>

            <Link
              href="/contact"
              className="block rounded-md px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:text-[#8BCBC1]"
            >
              Contact Us
            </Link>

            <div className="border-t border-white/15 pt-3">
              <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#8BCBC1]">
                Divisions
              </p>
              <div className="space-y-1">
                {headerDivisionLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-md px-3 py-2 text-xs font-semibold uppercase tracking-wider text-white/90 hover:bg-white/10 hover:text-[#8BCBC1]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3">
              <Link
                href="/contact?subject=Quote%20Request"
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#176B70] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-white"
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
