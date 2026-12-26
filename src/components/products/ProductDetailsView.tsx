"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  FileText,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import type { Product } from "@/data/products";
import { DownloadDatasheetButton } from "@/components/products/DownloadDatasheetButton";
import { CtaBanner } from "@/components/home/CtaBanner";
import { getWhatsAppHref, siteConfig } from "@/config/site";

export interface NormalizedRelatedProduct {
  id: string;
  href: string;
  name: string;
  image: string;
  shortDescription?: string;
  radius?: string;
  precipitationRate?: string;
  warranty?: string;
}

export interface NormalizedProductDetails {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  categoryHref: string;
  shortDescription: string;
  overview: string;
  image: string;
  galleryImages: string[];
  featured: boolean;
  keyBenefits?: string;
  keyFeatures: string[];
  specifications: { label: string; value: string }[];
  applications: string[];
  datasheetSummary: string;
  relatedProducts: NormalizedRelatedProduct[];
}

const FALLBACK_PRODUCT_IMAGE = "/images/products/sprinklers.jpg";

function isDynamicMedia(src: string): boolean {
  return (
    src.startsWith("/uploads/") ||
    src.startsWith("http://") ||
    src.startsWith("https://")
  );
}

export function ProductDetailsView({
  data,
}: {
  data: NormalizedProductDetails;
}) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<string>("overview");

  const resolveSafeImage = (src: string): string =>
    failedImages[src] ? FALLBACK_PRODUCT_IMAGE : src;

  const markImageFailed = (src: string) => {
    if (src === FALLBACK_PRODUCT_IMAGE) return;
    setFailedImages((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const rawHeroImage =
    selectedImage && data.galleryImages.includes(selectedImage)
      ? selectedImage
      : data.image;
  const heroImage = resolveSafeImage(rawHeroImage);

  const highlightSpecs = data.specifications.slice(0, 4);

  const whatsappProductHref = getWhatsAppHref(
    `Hello Design Irrigation team, I would like technical pricing & sizing details for ${data.name} (${data.id.toUpperCase()}).`
  );

  const datasheetProduct: Product = {
    id: data.id,
    slug: data.slug,
    name: data.name,
    categorySlug: data.categorySlug,
    categoryName: data.categoryName,
    shortDescription: data.shortDescription,
    overview: data.overview,
    image: data.image,
    featured: data.featured,
    keyFeatures: data.keyFeatures,
    specifications: data.specifications,
    applications:
      data.applications.length > 0
        ? data.applications
        : [
            data.categoryName,
            data.keyBenefits || "Commercial & Agricultural Irrigation",
          ].filter(Boolean),
    relatedSlugs: [],
    datasheetSummary: data.datasheetSummary,
  };

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: data.name,
    category: data.categoryName,
    description: data.overview,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
  };

  const sectionTabs = [
    { id: "overview", label: "Overview", visible: true },
    {
      id: "features",
      label: "Key Features",
      visible: data.keyFeatures.length > 0,
    },
    {
      id: "specifications",
      label: "Specifications",
      visible: data.specifications.length > 0,
    },
    {
      id: "applications",
      label: "Applications",
      visible: data.applications.length > 0,
    },
    {
      id: "related-products",
      label: "Related Products",
      visible: data.relatedProducts.length > 0,
    },
  ].filter((t) => t.visible);

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* 1. Hunter-Style Clean Breadcrumb & Category Utility Bar */}
      <div className="border-b border-[#CBE3F2] bg-[#F2F7FA]/75">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0F172A]"
          >
            <Link href="/" className="transition-colors hover:text-[#0F172A]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#0076B6]" />
            <Link
              href="/products"
              className="transition-colors hover:text-[#0F172A]"
            >
              Products
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#0076B6]" />
            <Link
              href={data.categoryHref}
              className="transition-colors hover:text-[#0F172A]"
            >
              {data.categoryName}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#0076B6]" />
            <span className="font-bold text-[#0F172A]">{data.name}</span>
          </nav>

          <Link
            href={data.categoryHref}
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#0076B6] transition-colors hover:text-[#0F172A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to {data.categoryName}</span>
          </Link>
        </div>
      </div>

      {/* 2. Above-the-Fold 2-Column Hunter Product Showcase (Gallery Left + Summary & CTAs Right) */}
      <section className="border-b border-[#CBE3F2] bg-white py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Crisp Framed Gallery + Thumbnail Switcher */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xs border border-[#CBE3F2] bg-[#F2F7FA]/40 shadow-xs">
                <Image
                  src={heroImage}
                  alt={data.name}
                  fill
                  preload
                  unoptimized={isDynamicMedia(heroImage)}
                  onError={() => markImageFailed(rawHeroImage)}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />

                {data.featured && (
                  <span className="absolute left-3 top-3 rounded-xs bg-[#0076B6] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white shadow-xs">
                    Featured Series
                  </span>
                )}

                {data.galleryImages.length > 1 && (
                  <span className="absolute bottom-3 right-3 rounded-xs bg-[#26619C]/85 px-2.5 py-1 text-[11px] font-bold text-white">
                    {data.galleryImages.indexOf(rawHeroImage) + 1} /{" "}
                    {data.galleryImages.length}
                  </span>
                )}
              </div>

              {data.galleryImages.length > 1 && (
                <div className="mt-3.5 grid grid-cols-4 gap-3 sm:grid-cols-5">
                  {data.galleryImages.map((imgUrl, idx) => {
                    const safeThumb = resolveSafeImage(imgUrl);
                    const isSelected = imgUrl === rawHeroImage;
                    return (
                      <button
                        key={`${imgUrl}-${idx}`}
                        type="button"
                        onClick={() => setSelectedImage(imgUrl)}
                        aria-label={`View image ${idx + 1} for ${data.name}`}
                        className={`relative aspect-square overflow-hidden rounded-xs border bg-[#F2F7FA]/40 transition-all ${
                          isSelected
                            ? "border-[#0076B6] ring-2 ring-[#0076B6]"
                            : "border-[#CBE3F2] opacity-80 hover:border-[#26619C] hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={safeThumb}
                          alt={`${data.name} view ${idx + 1}`}
                          fill
                          unoptimized={isDynamicMedia(safeThumb)}
                          onError={() => markImageFailed(imgUrl)}
                          sizes="120px"
                          className="object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Column: Title, Divider, Summary, At-a-Glance Specs & Actions */}
            <div className="lg:col-span-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0076B6]">
                {data.categoryName}
              </p>

              <h1 className="mt-2 font-heading text-3xl font-extrabold leading-[1.14] tracking-tight text-[#0F172A] sm:text-4xl">
                {data.name}
              </h1>

              <div className="mt-4 h-[3px] w-16 bg-[#0076B6]" />

              <p className="mt-5 text-base leading-relaxed text-[#0F172A]">
                {data.shortDescription}
              </p>

              {/* Hunter-Style Key Metrics Strip */}
              {highlightSpecs.length > 0 && (
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-2">
                  {highlightSpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-xs border border-[#CBE3F2] bg-[#F2F7FA]/55 px-4 py-3"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0076B6]">
                        {spec.label}
                      </p>
                      <p className="mt-1 font-heading text-sm font-extrabold text-[#0F172A] sm:text-base">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Key Benefits Quick Callout */}
              {data.keyBenefits && (
                <div className="mt-5 flex items-start gap-3 rounded-xs border-l-4 border-[#0076B6] bg-[#F2F7FA]/75 px-4 py-3.5">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0076B6]" />
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#0F172A]">
                      Key Benefits
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#0F172A]">
                      {data.keyBenefits}
                    </p>
                  </div>
                </div>
              )}

              {/* Action Buttons Row (Hunter Rectangular Corporate Style) */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href={`/send-quote?product=${encodeURIComponent(data.name)}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xs bg-[#0076B6] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-xs transition-colors hover:bg-[#26619C]"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <Link
                  href="/where-to-buy"
                  className="inline-flex items-center justify-center gap-2 rounded-xs border border-[#26619C] bg-white px-5 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0F172A] transition-colors hover:bg-[#26619C] hover:text-white"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Where to Buy</span>
                </Link>

                <a
                  href={whatsappProductHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xs border border-[#CBE3F2] bg-[#F2F7FA] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0F172A] transition-colors hover:border-[#0076B6] hover:bg-[#0076B6] hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Hunter-Style Horizontal Anchored Section Navigation Bar */}
      <div className="border-b border-[#0076B6]/40 bg-[#26619C] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Product Sections"
            className="flex items-center gap-1 overflow-x-auto py-0.5"
          >
            {sectionTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => scrollToSection(tab.id)}
                  className={`shrink-0 whitespace-nowrap border-b-2 px-4 py-3.5 font-heading text-xs font-bold uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? "border-[#CBE3F2] text-[#CBE3F2]"
                      : "border-transparent text-white/80 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* 4. Overview & Key Benefits Section */}
      <section
        id="overview"
        className="scroll-mt-28 border-b border-[#CBE3F2] bg-white py-12 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="inline-block border-b-2 border-[#0076B6] pb-2 font-heading text-lg font-extrabold uppercase tracking-[0.1em] text-[#0F172A]">
                Product Overview
              </h2>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#0F172A]">
                {data.categoryName} &bull; ID #{data.id.toUpperCase()}
              </p>
            </div>

            <div className="lg:col-span-8">
              <p className="text-base leading-relaxed text-[#0F172A]">
                {data.overview}
              </p>

              {(data.keyBenefits || data.datasheetSummary) && (
                <div className="mt-6 flex items-start gap-3 rounded-xs border border-[#CBE3F2] bg-[#F2F7FA]/65 p-5">
                  <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[#0076B6]" />
                  <p className="text-sm leading-relaxed text-[#0F172A]">
                    <strong className="font-bold text-[#0F172A]">
                      {data.keyBenefits
                        ? "Key Benefits: "
                        : "Sizing & Engineering Note: "}
                    </strong>
                    {data.keyBenefits || data.datasheetSummary}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Key Features Grid (Hunter Underlined Section Header + Crisp Bordered Cards) */}
      {data.keyFeatures.length > 0 && (
        <section
          id="features"
          className="scroll-mt-28 border-b border-[#CBE3F2] bg-[#F2F7FA]/65 py-12 lg:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="border-b border-[#CBE3F2] pb-4">
              <h2 className="font-heading text-2xl font-extrabold uppercase tracking-[0.06em] text-[#0F172A]">
                Key Features
              </h2>
              <p className="mt-1.5 text-sm text-[#0F172A]">
                Standard features and engineering highlights for {data.name}.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.keyFeatures.map((feature, idx) => (
                <div
                  key={`${feature}-${idx}`}
                  className="flex items-start gap-3.5 rounded-xs border border-[#CBE3F2] bg-white p-5 shadow-xs transition-colors hover:border-[#0076B6]"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xs bg-[#0076B6] text-white">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-bold leading-snug text-[#0F172A]">
                      {feature}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Operating Specifications Table + Resources Sidebar (Classic Hunter 2-Column Technical Table) */}
      {data.specifications.length > 0 && (
        <section
          id="specifications"
          className="scroll-mt-28 border-b border-[#CBE3F2] bg-white py-12 lg:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Left 8 Cols: Hunter Structured Specifications Table */}
              <div className="lg:col-span-8">
                <div className="border-b border-[#CBE3F2] pb-4">
                  <h2 className="font-heading text-2xl font-extrabold uppercase tracking-[0.06em] text-[#0F172A]">
                    Operating Specifications
                  </h2>
                  <p className="mt-1.5 text-sm text-[#0F172A]">
                    Verified performance parameters and technical attributes.
                  </p>
                </div>

                <div className="mt-6 overflow-hidden rounded-xs border border-[#CBE3F2]">
                  <div className="grid grid-cols-12 bg-[#26619C] px-5 py-3 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">
                    <div className="col-span-5">Specification</div>
                    <div className="col-span-7">Value / Rating</div>
                  </div>
                  <div className="divide-y divide-[#CBE3F2]">
                    {data.specifications.map((spec, idx) => (
                      <div
                        key={`${spec.label}-${idx}`}
                        className={`grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-12 sm:items-center sm:gap-4 ${
                          idx % 2 === 1 ? "bg-[#F2F7FA]/55" : "bg-white"
                        }`}
                      >
                        <div className="sm:col-span-5 font-heading text-sm font-bold text-[#0F172A]">
                          {spec.label}
                        </div>
                        <div className="sm:col-span-7 text-sm font-medium text-[#0F172A]">
                          {spec.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right 4 Cols: Resources, Datasheet & Consultation Card */}
              <div className="lg:col-span-4">
                <div className="rounded-xs border border-[#CBE3F2] bg-[#F2F7FA]/70 p-6">
                  <h3 className="border-b border-[#CBE3F2] pb-3 font-heading text-sm font-extrabold uppercase tracking-[0.12em] text-[#0F172A]">
                    Technical Resources &amp; Sizing
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-[#0F172A]">
                    Download the technical summary sheet or request project BOQ
                    pricing and hydraulic layout support from our engineering
                    team.
                  </p>

                  <div className="mt-5 space-y-3">
                    <div className="[&>button]:!w-full [&>button]:!rounded-xs [&>button]:!border-[#26619C] [&>button]:!bg-white [&>button]:!text-xs [&>button]:!font-extrabold [&>button]:!uppercase [&>button]:!tracking-[0.1em]">
                      <DownloadDatasheetButton product={datasheetProduct} />
                    </div>

                    <Link
                      href={`/contact?subject=${encodeURIComponent(
                        `BOQ & Technical Sizing: ${data.name}`
                      )}`}
                      className="flex w-full items-center justify-center gap-2 rounded-xs bg-[#26619C] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#0076B6]"
                    >
                      <span>Contact Product Team</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7. Applications Section (Rendered when static or structured applications list is present) */}
      {data.applications.length > 0 && (
        <section
          id="applications"
          className="scroll-mt-28 border-b border-[#CBE3F2] bg-[#F2F7FA]/55 py-12 lg:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="border-b border-[#CBE3F2] pb-4">
              <h2 className="font-heading text-2xl font-extrabold uppercase tracking-[0.06em] text-[#0F172A]">
                Recommended Applications
              </h2>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {data.applications.map((app, idx) => (
                <div
                  key={`${app}-${idx}`}
                  className="flex items-center gap-3 rounded-xs border border-[#CBE3F2] bg-white px-5 py-3.5 text-sm font-medium text-[#0F172A]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0076B6]" />
                  <span>{app}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Related & Compatible Products (Hunter Product Card Grid) */}
      {data.relatedProducts.length > 0 && (
        <section
          id="related-products"
          className="scroll-mt-28 bg-[#F2F7FA] py-14 lg:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#CBE3F2] pb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0076B6]">
                  Compatible Hardware
                </p>
                <h2 className="mt-1 font-heading text-2xl font-extrabold uppercase tracking-[0.06em] text-[#0F172A] sm:text-3xl">
                  Related Products
                </h2>
              </div>

              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xs border border-[#26619C] bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.1em] text-[#0F172A] transition-colors hover:bg-[#26619C] hover:text-white"
              >
                <span>View All Products</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.relatedProducts.map((rel) => {
                const safeRelImage = resolveSafeImage(rel.image);
                return (
                  <Link
                    key={rel.id}
                    href={rel.href}
                    className="group flex flex-col overflow-hidden rounded-xs border border-[#CBE3F2] bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0076B6] hover:shadow-md"
                  >
                    <div className="relative h-52 overflow-hidden border-b border-[#CBE3F2] bg-[#F2F7FA]/40">
                      <Image
                        src={safeRelImage}
                        alt={rel.name}
                        fill
                        unoptimized={isDynamicMedia(safeRelImage)}
                        onError={() => markImageFailed(rel.image)}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h3 className="font-heading text-sm font-extrabold uppercase tracking-[0.04em] text-[#0F172A] line-clamp-2 group-hover:text-[#0076B6]">
                          {rel.name}
                        </h3>
                        {rel.shortDescription && (
                          <p className="mt-2 text-xs leading-relaxed text-[#0F172A] line-clamp-2">
                            {rel.shortDescription}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 border-t border-[#CBE3F2]/70 pt-3">
                        {(rel.radius || rel.precipitationRate || rel.warranty) && (
                          <div className="mb-3 flex flex-wrap gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0F172A]">
                            {rel.radius && (
                              <span className="rounded-xs bg-[#F2F7FA] px-2 py-0.5">
                                Radius: {rel.radius}
                              </span>
                            )}
                            {rel.precipitationRate && (
                              <span className="rounded-xs bg-[#F2F7FA] px-2 py-0.5">
                                {rel.precipitationRate}
                              </span>
                            )}
                            {rel.warranty && (
                              <span className="rounded-xs bg-[#F2F7FA] px-2 py-0.5">
                                {rel.warranty}
                              </span>
                            )}
                          </div>
                        )}

                        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.1em] text-[#0076B6] group-hover:text-[#0F172A]">
                          <span>View Specifications</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </div>
  );
}
