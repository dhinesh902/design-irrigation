"use client";

import { type ReactNode, useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Search,
  X,
  ArrowRight,
  Phone,
  FileText,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { siteConfig } from "@/config/site";
import { solutions } from "@/data/solutions";
import {
  apiService,
  resolveApplicationHref,
  resolveCategoryHref,
  resolveMediaUrl,
  resolveProductHref,
  type ApplicationItem,
  type ApplicationProductItem,
  type CategoryNameItem,
  type CategoryProductNameItem,
  type ProductDetailsItem,
} from "@/services/apiService";

type MegaMenuKey = "products" | "solutions";

interface MegaColumn {
  heading: string;
  links: { label: string; href: string }[];
}

const solutionsMegaColumns: MegaColumn[] = [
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
];

export function Header(): ReactNode {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [activeMegaMenu, setActiveMegaMenu] = useState<
    "products" | "solutions" | null
  >(null);
  const [activeApplicationId, setActiveApplicationId] = useState<number | null>(
    null
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<MegaMenuKey | null>(
    null
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchState, setSearchState] = useState<{
    query: string;
    items: ProductDetailsItem[];
    error: string | null;
  } | null>(null);

  // Dynamic Header API State
  const [applications, setApplications] = useState<ApplicationItem[]>([]);
  const [applicationProducts, setApplicationProducts] = useState<
    ApplicationProductItem[]
  >([]);
  const [categories, setCategories] = useState<CategoryNameItem[]>([]);
  const [productsByCategory, setProductsByCategory] = useState<
    Record<number, CategoryProductNameItem[]>
  >({});
  const [loadingCategoryIds, setLoadingCategoryIds] = useState<
    Record<number, boolean>
  >({});
  const [loadingHeaderApis, setLoadingHeaderApis] = useState(true);

  const fetchedCategoryIdsRef = useRef<Set<number>>(new Set());
  const activeMegaMenuRef = useRef<"products" | "solutions" | null>(null);
  const searchContainerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setActiveMegaMenu(null);
    setActiveApplicationId(null);
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }

  useEffect(() => {
    activeMegaMenuRef.current = activeMegaMenu;
  }, [activeMegaMenu]);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const loadProductsForCategory = useCallback(async (categoryId: number) => {
    if (fetchedCategoryIdsRef.current.has(categoryId)) return;
    fetchedCategoryIdsRef.current.add(categoryId);

    setLoadingCategoryIds((prev) => ({ ...prev, [categoryId]: true }));

    try {
      const items = await apiService.getProductNamesByCategory(categoryId);
      setProductsByCategory((prev) => ({ ...prev, [categoryId]: items }));
    } catch {
      fetchedCategoryIdsRef.current.delete(categoryId);
    } finally {
      setLoadingCategoryIds((prev) => ({ ...prev, [categoryId]: false }));
    }
  }, []);

  useEffect(() => {
    let active = true;

    Promise.allSettled([
      apiService.getAllApplications(),
      apiService.getApplicationProducts(),
      apiService.getCategoryNames(),
    ]).then(([appsRes, appProductsRes, categoriesRes]) => {
      if (!active) return;

      if (appsRes.status === "fulfilled") {
        const activeApps = appsRes.value.filter(
          (app) => !app.status || app.status.toLowerCase() === "active"
        );
        setApplications(activeApps);
      }

      if (appProductsRes.status === "fulfilled") {
        setApplicationProducts(appProductsRes.value);
      }

      if (categoriesRes.status === "fulfilled") {
        const nextCategories = categoriesRes.value;
        setCategories(nextCategories);
        fetchedCategoryIdsRef.current.clear();
        if (activeMegaMenuRef.current === "products") {
          nextCategories.forEach((cat) => {
            void loadProductsForCategory(cat.id);
          });
        }
      }

      setLoadingHeaderApis(false);
    });

    return () => {
      active = false;
    };
  }, [loadProductsForCategory]);

  const openProductsMegaMenu = useCallback(() => {
    setActiveApplicationId(null);
    setActiveMegaMenu("products");
    categories.forEach((cat) => {
      void loadProductsForCategory(cat.id);
    });
  }, [categories, loadProductsForCategory]);

  useEffect(() => {
    let rafId = 0;
    let lastScrolled = false;

    const syncScrolled = () => {
      rafId = 0;
      const nextScrolled = window.scrollY > 16;
      if (nextScrolled !== lastScrolled) {
        lastScrolled = nextScrolled;
        setScrolled(nextScrolled);
      }
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(syncScrolled);
    };

    rafId = window.requestAnimationFrame(syncScrolled);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMegaMenu(null);
        setActiveApplicationId(null);
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const trimmedSearch = searchQuery.trim();

  useEffect(() => {
    if (trimmedSearch.length < 3) return;

    let active = true;
    const timer = setTimeout(() => {
      apiService
        .getAllProducts({ status: "active", search: trimmedSearch })
        .then((items) => {
          if (!active) return;
          const activeItems = items
            .filter(
              (item) => !item.status || item.status.toLowerCase() === "active"
            )
            .slice(0, 6);
          setSearchState({
            query: trimmedSearch,
            items: activeItems,
            error: null,
          });
        })
        .catch((error) => {
          if (!active) return;
          setSearchState({
            query: trimmedSearch,
            items: [],
            error:
              error instanceof Error
                ? error.message
                : "Unable to search products.",
          });
        });
    }, 250);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [trimmedSearch]);

  const isSearchingProducts =
    trimmedSearch.length >= 3 &&
    (searchState === null || searchState.query !== trimmedSearch);

  const searchResults =
    trimmedSearch.length >= 3 && searchState?.query === trimmedSearch
      ? searchState.items
      : [];

  const searchError =
    trimmedSearch.length >= 3 && searchState?.query === trimmedSearch
      ? searchState.error
      : null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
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
    return `relative inline-flex shrink-0 items-center gap-1 whitespace-nowrap px-2 py-2 font-heading text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors xl:px-2.5 xl:text-[11px] ${isActive
      ? "text-[#CBE3F2] after:absolute after:inset-x-2 after:bottom-0 after:h-[2px] after:bg-[#CBE3F2]"
      : "text-white/85 hover:text-white"
      }`;
  };

  const activeApplication =
    activeApplicationId !== null
      ? applications.find((app) => app.id === activeApplicationId)
      : undefined;

  const activeApplicationProducts = activeApplication
    ? applicationProducts.filter(
      (item) => item.applicationid === activeApplication.id
    )
    : [];

  const closeAllDropdowns = () => {
    setActiveMegaMenu(null);
    setActiveApplicationId(null);
  };

  return (
    <header
      ref={headerRef}
      onMouseLeave={closeAllDropdowns}
      className={`sticky top-0 z-50 w-full bg-[#26619C] text-white transition-shadow duration-300 ${scrolled
        ? "shadow-[0_10px_30px_rgba(15,23,42,0.28)]"
        : "border-b border-white/10"
        }`}
    >
      {/* Tier 1: Slim Architectural Applications Strip (API-Driven) */}
      <div className="relative border-b border-white/10 bg-[#1B4B7A] text-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-1.5 sm:px-6 lg:px-10">
          <nav
            aria-label="Business Applications"
            className="flex min-h-[20px] flex-wrap items-center gap-x-5 gap-y-1 text-[10px] font-medium uppercase tracking-[0.14em] sm:gap-x-6"
          >
            {applications.map((app) => {
              const href = resolveApplicationHref(app.applicationname);
              const isActive = pathname === href;
              const isHovered = activeApplicationId === app.id;
              return (
                <Link
                  key={app.id}
                  href={href}
                  onMouseEnter={() => {
                    setActiveMegaMenu(null);
                    setActiveApplicationId(app.id);
                  }}
                  onClick={closeAllDropdowns}
                  className={`shrink-0 whitespace-nowrap transition-colors ${isActive || isHovered
                    ? "font-bold text-[#CBE3F2] underline decoration-[#0076B6] underline-offset-4"
                    : "text-white/80 hover:text-white"
                    }`}
                >
                  {app.applicationname}
                </Link>
              );
            })}
          </nav>

          <a
            href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
            className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.12em] text-white/85 transition-colors hover:text-[#CBE3F2]"
          >
            <Phone className="h-3 w-3 text-[#CBE3F2]" />
            <span>{siteConfig.contact.phone}</span>
          </a>
        </div>

        {/* Tier 1 Application Hover Mega Card */}
        {activeApplication && (
          <div className="hidden lg:block absolute inset-x-0 top-full z-[65] max-h-[calc(100vh-11rem)] overflow-y-auto border-t border-white/15 bg-[#26619C] text-white shadow-[0_24px_55px_rgba(15,23,42,0.45)]">
            <div className="mx-auto max-w-[1440px] px-6 py-9 lg:px-10">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <h3 className="border-b border-white/40 pb-2.5 font-heading text-xs font-extrabold uppercase tracking-[0.14em] text-white">
                    <Link
                      href={resolveApplicationHref(
                        activeApplication.applicationname
                      )}
                      onClick={closeAllDropdowns}
                      className="transition-colors hover:text-[#CBE3F2]"
                    >
                      {activeApplication.applicationname}
                    </Link>
                  </h3>
                  {activeApplication.description && (
                    <p className="mt-4 text-[13px] leading-relaxed text-white/80">
                      {activeApplication.description}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-1 lg:col-span-3">
                  <h3 className="border-b border-white/40 pb-2.5 font-heading text-xs font-extrabold uppercase tracking-[0.14em] text-white">
                    {activeApplication.applicationname} Products
                  </h3>
                  {activeApplicationProducts.length > 0 ? (
                    <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {activeApplicationProducts.map((item, idx) => (
                        <li key={`${activeApplication.id}-${item.id}-${idx}`}>
                          <Link
                            href={resolveProductHref(
                              item.productname,
                              item.productid
                            )}
                            onClick={closeAllDropdowns}
                            className="inline-block text-[13px] font-normal text-white/85 transition-colors hover:text-[#CBE3F2]"
                          >
                            {item.productname}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-[13px] text-white/65">
                      No products available for this application.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Tier 2: Editorial Main Bar matching Reference (Brand Left | Center Nav | Crisp White Right Block) */}
      <div
        onMouseEnter={() => setActiveApplicationId(null)}
        className="relative flex min-h-[76px] w-full items-stretch justify-between"
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-stretch justify-between pl-4 sm:pl-6 lg:pl-10">
          {/* Left: Brand Mark */}
          <div className="flex shrink-0 items-center py-3 pr-4">
            <BrandLogo variant="light" />
          </div>

          {/* Center: Clean Spaced Uppercase Primary Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex flex-1 items-center justify-center gap-x-0.5 xl:gap-x-1.5 px-2"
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

            {/* Products Mega Menu Trigger */}
            <div onMouseEnter={openProductsMegaMenu} className="relative">
              <div
                className={`relative inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap px-2 py-2 font-heading text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors xl:px-2.5 xl:text-[11px] ${activeMegaMenu === "products" ||
                  pathname.startsWith("/products")
                  ? "text-[#CBE3F2] after:absolute after:inset-x-2 after:bottom-0 after:h-[2px] after:bg-[#CBE3F2]"
                  : "text-white/85 hover:text-white"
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
                    activeMegaMenu === "products"
                      ? setActiveMegaMenu(null)
                      : openProductsMegaMenu()
                  }
                  className="inline-flex items-center justify-center rounded p-0.5"
                >
                  <ChevronDown
                    className={`h-3 w-3 transition-transform duration-200 ${activeMegaMenu === "products" ? "rotate-180" : ""
                      }`}
                  />
                </button>
              </div>
            </div>

            {/* Solutions Mega Menu Trigger */}
            <div
              onMouseEnter={() => setActiveMegaMenu("solutions")}
              className="relative"
            >
              <div
                className={`relative inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap px-2 py-2 font-heading text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors xl:px-2.5 xl:text-[11px] ${activeMegaMenu === "solutions" ||
                  pathname.startsWith("/solutions")
                  ? "text-[#CBE3F2] after:absolute after:inset-x-2 after:bottom-0 after:h-[2px] after:bg-[#CBE3F2]"
                  : "text-white/85 hover:text-white"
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
                  className="inline-flex items-center justify-center rounded p-0.5"
                >
                  <ChevronDown
                    className={`h-3 w-3 transition-transform duration-200 ${activeMegaMenu === "solutions" ? "rotate-180" : ""
                      }`}
                  />
                </button>
              </div>
            </div>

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
              Contact
            </Link>
          </nav>

          {/* Right: Crisp White Architectural Utility Block + Mobile Toggle */}
          <div className="flex shrink-0 items-stretch">
            {/* Desktop/Tablet Solid White Utility Block (Search | Quote) */}
            <div
              ref={searchContainerRef}
              className="relative hidden sm:flex items-stretch divide-x divide-[#CBE3F2] bg-white text-[#0F172A]"
            >
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Toggle product search"
                aria-expanded={searchOpen}
                className="flex w-16 items-center justify-center px-4 text-[#0F172A] transition-colors hover:bg-[#F2F7FA] hover:text-[#0076B6] lg:w-20"
              >
                {searchOpen ? (
                  <X className="h-4 w-4" strokeWidth={2} />
                ) : (
                  <Search className="h-4 w-4" strokeWidth={2} />
                )}
              </button>

              <Link
                href="/send-quote"
                className="flex items-center justify-center gap-2 px-5 font-heading text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0F172A] transition-colors hover:bg-[#F2F7FA] hover:text-[#0076B6] lg:px-7"
              >
                <FileText className="h-4 w-4 text-[#0076B6]" strokeWidth={2} />
                <span>Send Quote</span>
              </Link>

              {/* Floating Instant Search Popover Anchored Below White Block */}
              {searchOpen && (
                <div className="absolute right-0 top-full z-[70] w-80 border border-[#CBE3F2] bg-white text-[#0F172A] shadow-[0_20px_50px_rgba(15,23,42,0.28)] sm:w-96">
                  <form
                    onSubmit={handleSearchSubmit}
                    className="flex items-center gap-2 border-b border-[#CBE3F2] bg-[#F2F7FA] px-4 py-3"
                  >
                    <Search className="h-4 w-4 shrink-0 text-[#0076B6]" />
                    <input
                      ref={searchInputRef}
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      aria-label="Search irrigation products"
                      placeholder="Search rotors, valves, dripline..."
                      className="min-w-0 flex-1 bg-transparent text-xs font-medium text-[#0F172A] placeholder:text-[#0F172A]/60 focus:outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        aria-label="Clear search query"
                        className="text-[#0F172A]/65 hover:text-[#0F172A]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button
                      type="submit"
                      aria-label="Submit search"
                      className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#0076B6] text-white transition-colors hover:bg-[#26619C]"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </form>

                  {trimmedSearch.length > 0 && trimmedSearch.length < 3 && (
                    <div className="px-4 py-4 text-center text-xs text-[#0F172A]/75">
                      Type at least 3 characters to search products.
                    </div>
                  )}

                  {trimmedSearch.length >= 3 && (
                    <div>
                      {isSearchingProducts ? (
                        <div className="px-4 py-4 text-center text-xs font-medium text-[#0F172A]/75">
                          Searching products...
                        </div>
                      ) : searchError ? (
                        <div className="px-4 py-4 text-center text-xs text-red-600">
                          {searchError}
                        </div>
                      ) : searchResults.length > 0 ? (
                        <>
                          <div className="border-b border-[#CBE3F2] bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#0076B6]">
                            Matching Products
                          </div>
                          <div className="divide-y divide-[#CBE3F2]">
                            {searchResults.map((product) => {
                              const thumbSrc = product.thumnailimage
                                ? resolveMediaUrl(product.thumnailimage)
                                : "/images/products/sprinklers.jpg";
                              const isDynamicThumb =
                                thumbSrc.startsWith("/uploads/") ||
                                thumbSrc.startsWith("http://") ||
                                thumbSrc.startsWith("https://");

                              return (
                                <Link
                                  key={product.id}
                                  href={`/products/${product.id}`}
                                  onClick={() => setSearchOpen(false)}
                                  className="flex items-center justify-between gap-3 px-4 py-2.5 transition-colors hover:bg-[#F2F7FA]"
                                >
                                  <div className="flex min-w-0 items-center gap-3">
                                    <div className="relative h-9 w-9 shrink-0 overflow-hidden border border-[#CBE3F2] bg-[#F2F7FA]">
                                      <Image
                                        src={thumbSrc}
                                        alt={product.productname}
                                        fill
                                        unoptimized={isDynamicThumb}
                                        sizes="36px"
                                        className="object-cover"
                                      />
                                    </div>
                                    <div className="min-w-0">
                                      <p className="truncate text-xs font-bold text-[#0F172A]">
                                        {product.productname}
                                      </p>
                                      {product.shortdescription && (
                                        <p className="truncate text-[11px] text-[#0F172A]/70">
                                          {product.shortdescription}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#0076B6]" />
                                </Link>
                              );
                            })}
                          </div>
                          <button
                            type="button"
                            onClick={handleSearchSubmit}
                            className="flex w-full items-center justify-between bg-[#26619C] px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-[#CBE3F2] transition-colors hover:bg-[#0076B6] hover:text-white"
                          >
                            <span>
                              View all results for &ldquo;{trimmedSearch}&rdquo;
                            </span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </>
                      ) : (
                        <div className="px-4 py-4 text-center text-xs text-[#0F172A]">
                          No matching products found. Press Enter to browse
                          catalog.
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center px-4 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white hover:bg-white/10"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Full-Width Dark Mega Menu: Products & Solutions */}
      {activeMegaMenu === "products" && (
        <div className="hidden lg:block absolute inset-x-0 top-full z-50 max-h-[calc(100vh-11rem)] overflow-y-auto border-t border-white/15 bg-[#26619C] text-white shadow-[0_24px_55px_rgba(15,23,42,0.45)]">
          <div className="mx-auto max-w-[1440px] px-6 py-9 lg:px-10">
            {categories.length > 0 ? (
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {categories.map((category) => {
                  const categoryHref = resolveCategoryHref(
                    category.categoryname
                  );
                  const categoryProducts =
                    productsByCategory[category.id] ?? [];
                  const isLoading = Boolean(loadingCategoryIds[category.id]);

                  return (
                    <div
                      key={category.id}
                      onMouseEnter={() =>
                        void loadProductsForCategory(category.id)
                      }
                    >
                      <h3 className="border-b border-white/40 pb-2.5 font-heading text-xs font-extrabold uppercase tracking-[0.14em] text-white">
                        <Link
                          href={categoryHref}
                          onClick={closeAllDropdowns}
                          className="transition-colors hover:text-[#CBE3F2]"
                        >
                          {category.categoryname}
                        </Link>
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {isLoading && categoryProducts.length === 0 ? (
                          <li className="text-[13px] text-white/60">
                            Loading products...
                          </li>
                        ) : categoryProducts.length > 0 ? (
                          categoryProducts.map((item, idx) => (
                            <li key={`${category.id}-${item.productid}-${idx}`}>
                              <Link
                                href={resolveProductHref(
                                  item.productname,
                                  item.productid
                                )}
                                onClick={closeAllDropdowns}
                                className="inline-block text-[13px] font-normal text-white/85 transition-colors hover:text-[#CBE3F2]"
                              >
                                {item.productname}
                              </Link>
                            </li>
                          ))
                        ) : (
                          <li className="text-[13px] text-white/65">
                            No products available.
                          </li>
                        )}
                      </ul>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-white/75">
                {loadingHeaderApis
                  ? "Loading product categories..."
                  : "No product categories available."}
              </p>
            )}
          </div>
        </div>
      )}

      {activeMegaMenu === "solutions" && (
        <div className="hidden lg:block absolute inset-x-0 top-full z-50 border-t border-white/15 bg-[#26619C] text-white shadow-[0_24px_55px_rgba(15,23,42,0.45)]">
          <div className="mx-auto max-w-[1440px] px-6 py-9 lg:px-10">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {solutionsMegaColumns.map((column) => (
                <div key={column.heading}>
                  <h3 className="border-b border-white/40 pb-2.5 font-heading text-xs font-extrabold uppercase tracking-[0.14em] text-white">
                    {column.heading}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          onClick={() => setActiveMegaMenu(null)}
                          className="inline-block text-[13px] font-normal text-white/85 transition-colors hover:text-[#CBE3F2]"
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
        <div className="lg:hidden border-t border-white/10 bg-[#26619C] text-white max-h-[calc(100vh-7rem)] overflow-y-auto">
          <div className="space-y-1 px-4 py-4">
            <form
              onSubmit={handleSearchSubmit}
              className="mb-3 flex items-center gap-2 border border-white/25 bg-white/10 p-1 pl-3.5 sm:hidden"
            >
              <Search className="h-4 w-4 shrink-0 text-[#CBE3F2]" />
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
                className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#0076B6] text-white"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>

            <Link
              href="/"
              className="block px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:text-[#CBE3F2]"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:text-[#CBE3F2]"
            >
              Company
            </Link>

            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion(
                    mobileAccordion === "products" ? null : "products"
                  )
                }
                className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10"
              >
                <span>Products</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileAccordion === "products" ? "rotate-180" : ""
                    }`}
                />
              </button>
              {mobileAccordion === "products" && (
                <div className="ml-3 mt-1 space-y-1 border-l-2 border-[#0076B6] pl-3">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={resolveCategoryHref(cat.categoryname)}
                      className="block py-1.5 text-sm text-white/85 hover:text-[#CBE3F2]"
                    >
                      {cat.categoryname}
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
                className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10"
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileAccordion === "solutions" ? "rotate-180" : ""
                    }`}
                />
              </button>
              {mobileAccordion === "solutions" && (
                <div className="ml-3 mt-1 space-y-1 border-l-2 border-[#0076B6] pl-3">
                  <Link
                    href="/solutions"
                    className="block py-1.5 text-sm font-semibold text-[#CBE3F2]"
                  >
                    All Solutions
                  </Link>
                  {solutions.map((sol) => (
                    <Link
                      key={sol.slug}
                      href={`/solutions#${sol.slug}`}
                      className="block py-1.5 text-sm text-white/85 hover:text-[#CBE3F2]"
                    >
                      {sol.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/blog"
              className="block px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:text-[#CBE3F2]"
            >
              Blog
            </Link>

            <Link
              href="/brands"
              className="block px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:text-[#CBE3F2]"
            >
              Brands
            </Link>

            <Link
              href="/where-to-buy"
              className="block px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:text-[#CBE3F2]"
            >
              Where to Buy
            </Link>

            <Link
              href="/contact"
              className="block px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:text-[#CBE3F2]"
            >
              Contact Us
            </Link>

            {applications.length > 0 && (
              <div className="border-t border-white/15 pt-3">
                <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#CBE3F2]">
                  Applications
                </p>
                <div className="space-y-1">
                  {applications.map((app) => (
                    <Link
                      key={app.id}
                      href={resolveApplicationHref(app.applicationname)}
                      className="block px-3 py-2 text-xs font-semibold uppercase tracking-wider text-white/90 hover:bg-white/10 hover:text-[#CBE3F2]"
                    >
                      {app.applicationname}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-3">
              <Link
                href="/send-quote"
                className="flex w-full items-center justify-center gap-2 bg-white px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-[#0F172A]"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
