"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Menu, Search, X, ArrowRight, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { siteConfig } from "@/config/site";
import { headerDivisionLinks } from "@/data/divisions";
import { productCategories, products } from "@/data/products";
import { solutions } from "@/data/solutions";

type DivisionMenuSlug =
  | "landscape-irrigation"
  | "agricultural-irrigation"
  | "golf-irrigation";

type MegaMenuKey = "products" | "solutions" | DivisionMenuSlug;

interface MegaColumn {
  heading: string;
  links: { label: string; href: string }[];
}

const divisionNavItems: {
  label: string;
  slug: DivisionMenuSlug;
  href: string;
}[] = [
  {
    label: "Landscape",
    slug: "landscape-irrigation",
    href: "/divisions/landscape-irrigation",
  },
  {
    label: "Agriculture",
    slug: "agricultural-irrigation",
    href: "/divisions/agricultural-irrigation",
  },
  {
    label: "Golf",
    slug: "golf-irrigation",
    href: "/divisions/golf-irrigation",
  },
];

const megaMenusByKey: Record<MegaMenuKey, MegaColumn[]> = {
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
  "landscape-irrigation": [
    {
      heading: "Landscape Products",
      links: [
        {
          label: "DI-Pro Gear-Driven Turf Rotor",
          href: "/products/di-pro-rotor-series",
        },
        {
          label: "DI-MultiStream Rotary Nozzle",
          href: "/products/di-rotary-spray-nozzle",
        },
        {
          label: "DI-ClimaSmart Wi-Fi Controller",
          href: "/products/di-smart-wifi-controller",
        },
        {
          label: "DI-Hydra Electric Solenoid Valve",
          href: "/products/di-solenoid-control-valve",
        },
        {
          label: "DI-Flex Swing Joint & Manifold Kit",
          href: "/products/di-pvc-riser-manifold",
        },
        {
          label: "DI-Sense Soil Moisture & Rain Suite",
          href: "/products/di-rain-soil-sensor-kit",
        },
      ],
    },
    {
      heading: "Landscape Innovations",
      links: [
        {
          label: "Landscape Irrigation Overview",
          href: "/divisions/landscape-irrigation",
        },
        {
          label: "Landscape Lighting Integration",
          href: "/divisions/landscape-lighting",
        },
        {
          label: "Smart Irrigation Automation",
          href: "/solutions#smart-irrigation-systems",
        },
        {
          label: "Matched-Precipitation Zoning",
          href: "/solutions#sprinkler-irrigation",
        },
      ],
    },
    {
      heading: "Landscape Resources",
      links: [
        {
          label: "Sprinklers & Nozzles Catalog",
          href: "/products?category=sprinklers",
        },
        {
          label: "Smart Controllers Catalog",
          href: "/products?category=controllers",
        },
        {
          label: "Pipes & Manifold Fittings",
          href: "/products?category=pipes-fittings",
        },
        { label: "Completed Campus Projects", href: "/projects" },
        { label: "Frequently Asked Questions", href: "/faqs" },
      ],
    },
    {
      heading: "Landscape Support",
      links: [
        {
          label: "Contact Landscape Sales",
          href: "/contact?subject=Landscape%20Irrigation%20Enquiry",
        },
        { label: "Where to Buy & Branches", href: "/where-to-buy" },
        {
          label: "Request BOQ & Hydraulic Design",
          href: "/contact?subject=Landscape%20BOQ%20Request",
        },
        { label: "About Design Irrigation", href: "/about" },
      ],
    },
  ],
  "agricultural-irrigation": [
    {
      heading: "Agriculture Products",
      links: [
        {
          label: "DI-Flow PC Inline Dripline",
          href: "/products/di-pc-inline-dripline",
        },
        {
          label: "DI-RootZone Micro Emitter Assembly",
          href: "/products/di-micro-emitter-manifold",
        },
        {
          label: "DI-Vortex Hydrocyclone Separator",
          href: "/products/di-hydrocyclone-separator",
        },
        {
          label: "DI-AgriFlow Centrifugal Pump",
          href: "/products/di-agricultural-transfer-pump",
        },
        {
          label: "DI-Lock HDPE & Compression Fittings",
          href: "/products/di-hdpe-manifold-fittings",
        },
        {
          label: "DI-Shield Disc & Screen Filter",
          href: "/products/di-disc-screen-filter",
        },
      ],
    },
    {
      heading: "Agriculture Innovations",
      links: [
        {
          label: "Agricultural Irrigation Overview",
          href: "/divisions/agricultural-irrigation",
        },
        {
          label: "Precision Root-Zone Drip",
          href: "/solutions#drip-irrigation",
        },
        {
          label: "Pumping & Filtration Headworks",
          href: "/solutions#water-management-solutions",
        },
        {
          label: "Wireless Telemetry & Field Nodes",
          href: "/products/di-lora-telemetry-node",
        },
      ],
    },
    {
      heading: "Agriculture Resources",
      links: [
        {
          label: "Drip Irrigation Systems Catalog",
          href: "/products?category=drip-systems",
        },
        {
          label: "Filtration & Sand Separators",
          href: "/products?category=filters",
        },
        {
          label: "Agricultural Pump Units",
          href: "/products?category=pumps",
        },
        { label: "Completed Estate Projects", href: "/projects" },
        { label: "Technical FAQs", href: "/faqs" },
      ],
    },
    {
      heading: "Agriculture Support",
      links: [
        {
          label: "Contact Agriculture Sales",
          href: "/contact?subject=Agricultural%20Irrigation%20Enquiry",
        },
        { label: "Where to Buy & Offices", href: "/where-to-buy" },
        {
          label: "Request Farm Survey & BOQ",
          href: "/contact?subject=Farm%20Survey%20Request",
        },
        {
          label: "South India Branch Desks",
          href: "/where-to-buy#office-locations",
        },
      ],
    },
  ],
  "golf-irrigation": [
    {
      heading: "Golf Products",
      links: [
        {
          label: "DI-Grid Two-Wire Decoder Controller",
          href: "/products/di-central-decoder-controller",
        },
        {
          label: "DI-Pro Gear-Driven Turf Rotor",
          href: "/products/di-pro-rotor-series",
        },
        {
          label: "DI-Boost Vertical Multistage Pump",
          href: "/products/di-multistage-booster-pump",
        },
        {
          label: "DI-ReguFlow Pressure Control Valve",
          href: "/products/di-pressure-regulating-valve",
        },
        {
          label: "DI-Shield Disc & Screen Filter",
          href: "/products/di-disc-screen-filter",
        },
        {
          label: "DI-Telemetry Wireless Field Node",
          href: "/products/di-lora-telemetry-node",
        },
      ],
    },
    {
      heading: "Golf Innovations",
      links: [
        {
          label: "Golf Irrigation Overview",
          href: "/divisions/golf-irrigation",
        },
        {
          label: "Two-Wire Central Control",
          href: "/solutions#smart-irrigation-systems",
        },
        {
          label: "High-Throw Turf Rotors",
          href: "/solutions#sprinkler-irrigation",
        },
        {
          label: "Booster Station Hydraulics",
          href: "/solutions#water-management-solutions",
        },
      ],
    },
    {
      heading: "Golf Resources",
      links: [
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
    },
    {
      heading: "Golf Support",
      links: [
        {
          label: "Contact Golf Specialist",
          href: "/contact?subject=Golf%20Irrigation%20Projects",
        },
        { label: "Where to Buy & Offices", href: "/where-to-buy" },
        {
          label: "Request Golf Site Study",
          href: "/contact?subject=Golf%20Site%20Study",
        },
        {
          label: "Support Office Locations",
          href: "/where-to-buy#office-locations",
        },
      ],
    },
  ],
};

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [activeMegaMenu, setActiveMegaMenu] = useState<MegaMenuKey | null>(
    null
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<MegaMenuKey | null>(
    null
  );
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
    return `relative inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xs px-2 py-2 font-heading text-[11px] font-bold uppercase tracking-[0.08em] transition-colors xl:px-2.5 xl:text-xs ${
      isActive
        ? "text-[#ECC95B] after:absolute after:inset-x-2 after:bottom-0 after:h-[2px] after:bg-[#ECC95B]"
        : "text-white/90 hover:text-[#ECC95B]"
    }`;
  };

  const activeMegaColumns = activeMegaMenu
    ? megaMenusByKey[activeMegaMenu]
    : null;

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setActiveMegaMenu(null)}
      className={`sticky top-0 z-50 w-full bg-[#233E26] text-white transition-shadow duration-300 ${
        scrolled
          ? "shadow-[0_8px_28px_rgba(13,26,15,0.28)]"
          : "border-b border-white/10"
      }`}
    >
      {/* Tier 1: Deep Dark Olive Utility & Division Bar */}
      <div className="border-b border-white/10 bg-[#152817] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Business Divisions"
            className="flex flex-1 flex-wrap items-center gap-x-5 gap-y-1.5 py-2 text-[11px] font-medium uppercase tracking-[0.09em] sm:gap-x-7"
          >
            {headerDivisionLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => {
                    if (
                      item.href === "/divisions/landscape-irrigation" ||
                      item.href === "/divisions/agricultural-irrigation" ||
                      item.href === "/divisions/golf-irrigation"
                    ) {
                      setActiveMegaMenu(
                        item.href.replace("/divisions/", "") as DivisionMenuSlug
                      );
                    } else {
                      setActiveMegaMenu(null);
                    }
                  }}
                  onClick={() => setActiveMegaMenu(null)}
                  className={`shrink-0 whitespace-nowrap transition-colors ${
                    isActive
                      ? "font-bold text-[#ECC95B]"
                      : "text-white/80 hover:text-[#ECC95B]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Compact Right Utility: Phone & Search */}
          <div className="flex shrink-0 items-center gap-4">
            <a
              href="tel:+919688766107"
              className="hidden xl:inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-white/85 transition-colors hover:text-[#ECC95B]"
            >
              <Phone className="h-3.5 w-3.5 text-[#ECC95B]" />
              <span>{siteConfig.contact.phone}</span>
            </a>

            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label={searchOpen ? "Close product search" : "Search products"}
              aria-expanded={searchOpen}
              className={`group inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider shadow-xs transition-all ${
                searchOpen
                  ? "border-[#ECC95B] bg-[#ECC95B] text-[#1D2D1B]"
                  : "border-[#ECC95B]/55 bg-white/12 text-white hover:border-[#ECC95B] hover:bg-[#ECC95B] hover:text-[#1D2D1B]"
              }`}
            >
              {searchOpen ? (
                <>
                  <X className="h-3.5 w-3.5" strokeWidth={2.4} />
                  <span className="hidden sm:inline">Close</span>
                </>
              ) : (
                <>
                  <Search
                    className="h-3.5 w-3.5 text-[#ECC95B] transition-colors group-hover:text-[#1D2D1B]"
                    strokeWidth={2.3}
                  />
                  <span className="hidden sm:inline">Search</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Tier 2: Bold Uppercase Navigation Bar (Wraps Cleanly Across Responsive Breakpoints) */}
      <div className="relative mx-auto flex min-h-[74px] max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:px-6 lg:px-8">
        {/* Mobile Logo (Left) */}
        <div className="lg:hidden">
          <BrandLogo variant="light" />
        </div>

        {/* Desktop Main Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex flex-1 flex-wrap items-center gap-x-0.5 gap-y-1 xl:gap-x-1.5"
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
              className={`relative inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded-xs px-2 py-2 font-heading text-[11px] font-bold uppercase tracking-[0.08em] transition-colors xl:px-2.5 xl:text-xs ${
                activeMegaMenu === "products" ||
                pathname.startsWith("/products")
                  ? "text-[#ECC95B] after:absolute after:inset-x-2 after:bottom-0 after:h-[2px] after:bg-[#ECC95B]"
                  : "text-white/90 hover:text-[#ECC95B]"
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
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    activeMegaMenu === "products" ? "rotate-180" : ""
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
              className={`relative inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded-xs px-2 py-2 font-heading text-[11px] font-bold uppercase tracking-[0.08em] transition-colors xl:px-2.5 xl:text-xs ${
                activeMegaMenu === "solutions" ||
                pathname.startsWith("/solutions")
                  ? "text-[#ECC95B] after:absolute after:inset-x-2 after:bottom-0 after:h-[2px] after:bg-[#ECC95B]"
                  : "text-white/90 hover:text-[#ECC95B]"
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
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    activeMegaMenu === "solutions" ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          </div>

          <Link
            href="/projects"
            onMouseEnter={() => setActiveMegaMenu(null)}
            className={navLinkClass("/projects")}
          >
            Our Projects
          </Link>

          {/* Landscape, Agriculture & Golf Menus (Hover Opens Full-Width 4-Column Mega Menu) */}
          {divisionNavItems.map((item) => {
            const isOpen = activeMegaMenu === item.slug;
            const isRouteActive = pathname === item.href;
            return (
              <div
                key={item.slug}
                onMouseEnter={() => setActiveMegaMenu(item.slug)}
                className="relative"
              >
                <div
                  className={`relative inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded-xs px-2 py-2 font-heading text-[11px] font-bold uppercase tracking-[0.08em] transition-colors xl:px-2.5 xl:text-xs ${
                    isOpen || isRouteActive
                      ? "text-[#ECC95B] after:absolute after:inset-x-2 after:bottom-0 after:h-[2px] after:bg-[#ECC95B]"
                      : "text-white/90 hover:text-[#ECC95B]"
                  }`}
                >
                  <Link
                    href={item.href}
                    onClick={() => setActiveMegaMenu(null)}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-label={`Toggle ${item.label} mega menu`}
                    aria-expanded={isOpen}
                    onClick={() =>
                      setActiveMegaMenu(isOpen ? null : item.slug)
                    }
                    className="ml-0.5 inline-flex items-center justify-center rounded p-0.5"
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
              </div>
            );
          })}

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

      {/* Unified Full-Width 4-Column Dark Mega Menu (Products, Solutions, Landscape, Agriculture & Golf) */}
      {activeMegaColumns && (
        <div className="hidden lg:block absolute inset-x-0 top-full z-50 border-t border-white/15 bg-[#19301C] text-white shadow-[0_24px_55px_rgba(10,20,11,0.45)]">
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
                          className="inline-block text-[13px] font-normal text-white/85 transition-colors hover:text-[#ECC95B]"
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

      {/* Global Search Drawer */}
      {searchOpen && (
        <div className="border-t border-white/10 bg-[#FAF8F2] px-4 py-4 text-[#1F2937] sm:px-6">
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
        <div className="lg:hidden border-t border-white/10 bg-[#19301C] text-white max-h-[calc(100vh-7rem)] overflow-y-auto">
          <div className="space-y-1 px-4 py-4">
            <Link
              href="/"
              className="block rounded-md px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:text-[#ECC95B]"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block rounded-md px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:text-[#ECC95B]"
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
                  className={`h-4 w-4 transition-transform ${
                    mobileAccordion === "products" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "products" && (
                <div className="ml-3 mt-1 space-y-1 border-l-2 border-[#ECC95B] pl-3">
                  <Link
                    href="/products"
                    className="block py-1.5 text-sm font-semibold text-[#ECC95B]"
                  >
                    All Products
                  </Link>
                  {productCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/products?category=${cat.slug}`}
                      className="block py-1.5 text-sm text-white/85 hover:text-[#ECC95B]"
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
                  className={`h-4 w-4 transition-transform ${
                    mobileAccordion === "solutions" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "solutions" && (
                <div className="ml-3 mt-1 space-y-1 border-l-2 border-[#ECC95B] pl-3">
                  <Link
                    href="/solutions"
                    className="block py-1.5 text-sm font-semibold text-[#ECC95B]"
                  >
                    All Solutions
                  </Link>
                  {solutions.map((sol) => (
                    <Link
                      key={sol.slug}
                      href={`/solutions#${sol.slug}`}
                      className="block py-1.5 text-sm text-white/85 hover:text-[#ECC95B]"
                    >
                      {sol.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/projects"
              className="block rounded-md px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:text-[#ECC95B]"
            >
              Our Projects
            </Link>

            {divisionNavItems.map((item) => {
              const isOpen = mobileAccordion === item.slug;
              const columns = megaMenusByKey[item.slug];
              return (
                <div key={item.slug}>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion(isOpen ? null : item.slug)
                    }
                    className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="ml-3 mt-1 space-y-1 border-l-2 border-[#ECC95B] pl-3">
                      <Link
                        href={item.href}
                        className="block py-1.5 text-sm font-semibold text-[#ECC95B]"
                      >
                        {item.label} Overview
                      </Link>
                      {columns[0].links.map((prodLink) => (
                        <Link
                          key={prodLink.href}
                          href={prodLink.href}
                          className="block py-1.5 text-sm text-white/85 hover:text-[#ECC95B]"
                        >
                          {prodLink.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              href="/where-to-buy"
              className="block rounded-md px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:text-[#ECC95B]"
            >
              Where to Buy
            </Link>

            <Link
              href="/contact"
              className="block rounded-md px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:text-[#ECC95B]"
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
