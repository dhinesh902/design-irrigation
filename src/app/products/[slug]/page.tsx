import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Droplets,
  FileText,
  Gauge,
  Layers,
  MessageCircle,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { getProductBySlug, products } from "@/data/products";
import { DownloadDatasheetButton } from "@/components/products/DownloadDatasheetButton";
import { CtaBanner } from "@/components/home/CtaBanner";
import { getWhatsAppHref, siteConfig } from "@/config/site";

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | ${siteConfig.name}`,
      description: product.shortDescription,
      images: [product.image],
    },
  };
}

const featureIcons = [Droplets, Gauge, Layers, Wrench, ShieldCheck, CheckCircle2];

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = product.relatedSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const highlightSpecs = product.specifications.slice(0, 3);

  const whatsappProductHref = getWhatsAppHref(
    `Hello Design Irrigation team, I would like technical pricing & sizing details for ${product.name} (${product.id.toUpperCase()}).`
  );

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    category: product.categoryName,
    description: product.overview,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
  };

  return (
    <div className="bg-[#E8F5F1] text-[#123C46]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* Top Airy Navigation & Breadcrumb Strip */}
      <div className="bg-white/80 backdrop-blur-xs border-b border-[#8BCBC1]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#3E626A]"
          >
            <Link href="/" className="transition-colors hover:text-[#123C46]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href="/products"
              className="transition-colors hover:text-[#123C46]"
            >
              Products
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href={`/products?category=${product.categorySlug}`}
              className="transition-colors hover:text-[#123C46]"
            >
              {product.categoryName}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#123C46]">{product.name}</span>
          </nav>

          <Link
            href={`/products?category=${product.categorySlug}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#8BCBC1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#123C46] transition-colors hover:border-[#123C46] hover:bg-[#123C46] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to {product.categoryName}</span>
          </Link>
        </div>
      </div>

      {/* 1. Framed Full-Bleed Photographic Hero with Floating Bottom-Right Info Card */}
      <section className="bg-white pb-12 pt-6 lg:pb-16 lg:pt-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2px] bg-[#123C46] shadow-[0_24px_60px_rgba(18,60,70,0.14)]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              preload
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center"
            />
            {/* Smooth Dark Olive Vignette for High-Contrast Editorial Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#123C46]/90 via-[#123C46]/45 to-[#123C46]/25" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#123C46]/85 via-[#123C46]/40 to-transparent" />

            <div className="relative z-10 flex min-h-[430px] flex-col justify-between p-6 sm:min-h-[480px] sm:p-10 lg:min-h-[520px] lg:p-12">
              {/* Top Pill Row inside Hero */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/25 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#269A91]" />
                  {product.categoryName}
                </span>

                {product.featured && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#176B70] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                    Featured Series
                  </span>
                )}
              </div>

              {/* Bottom Content Split: Title + Pill CTAs Left, Floating White Card Right */}
              <div className="mt-16 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h1 className="font-heading text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                    {product.name}
                  </h1>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                    {product.shortDescription}
                  </p>

                  {/* Pill Buttons matching Reference Hero */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/contact?subject=${encodeURIComponent(
                        `Enquiry: ${product.name}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#123C46] shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#176B70] hover:text-white"
                    >
                      <span>Send Product Enquiry</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    <a
                      href={whatsappProductHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/55 bg-white/10 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#123C46]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp Quote</span>
                    </a>
                  </div>
                </div>

                {/* Bottom-Right Floating White Card matching Reference "Free Online Training" Card */}
                <div className="lg:col-span-5 lg:flex lg:justify-end">
                  <div className="flex w-full max-w-md items-center gap-4 rounded-[0px] bg-white p-3.5 shadow-[0_18px_40px_rgba(0,0,0,0.22)]">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#E8F5F1]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                      <span className="absolute bottom-1.5 left-1.5 rounded-full bg-[#123C46]/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                        Spec
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-heading text-sm font-bold text-[#123C46] line-clamp-1">
                        Series {product.id.toUpperCase()}
                      </p>
                      <p className="mt-0.5 text-xs text-[#3E626A]">
                        {product.specifications.length} Hydraulic Specs •{" "}
                        {product.applications.length} Applications
                      </p>

                      <div className="mt-3 [&>button]:!rounded-full [&>button]:!border-[#123C46] [&>button]:!bg-[#123C46] [&>button]:!px-4 [&>button]:!py-2 [&>button]:!text-xs [&>button]:!font-bold [&>button]:!text-white hover:[&>button]:!bg-[#176B70]">
                        <DownloadDatasheetButton product={product} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Editorial Statement With Inline Rounded Photo Pills (Reference "About Us" Block) */}
      <section className="border-b border-[#8BCBC1] bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#8BCBC1] bg-[#E8F5F1] px-3.5 py-1.5 text-xs font-semibold text-[#123C46]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#123C46]" />
                Product Overview
              </span>
            </div>

            <div className="lg:col-span-9">
              <h2 className="font-heading text-2xl font-medium leading-[1.42] tracking-tight text-[#123C46] sm:text-3xl lg:text-[2.15rem]">
                Engineered for{" "}
                <span className="relative mx-1 inline-block h-8 w-16 align-middle overflow-hidden rounded-full border border-[#8BCBC1] sm:h-10 sm:w-20">
                  <Image
                    src={product.image}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </span>{" "}
                {product.categoryName.toLowerCase()} reliability, delivering
                consistent{" "}
                <span className="relative mx-1 inline-block h-8 w-16 align-middle overflow-hidden rounded-full border border-[#8BCBC1] sm:h-10 sm:w-20">
                  <Image
                    src="/images/solutions/drip.jpg"
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </span>{" "}
                water distribution and{" "}
                <span className="relative mx-1 inline-block h-8 w-16 align-middle overflow-hidden rounded-full border border-[#8BCBC1] sm:h-10 sm:w-20">
                  <Image
                    src="/images/solutions/smart-systems.jpg"
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </span>{" "}
                long-term field performance.
              </h2>

              <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#3E626A]">
                {product.overview}
              </p>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#8BCBC1] bg-[#E8F5F1] p-5">
                <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[#123C46]" />
                <p className="text-sm leading-relaxed text-[#3E626A]">
                  <strong className="font-semibold text-[#123C46]">
                    Sizing &amp; Configuration Note:
                  </strong>{" "}
                  {product.datasheetSummary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Key Engineering Features — 4-Card Staggered Bento Grid (Reference "Our Services") */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-6 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#8BCBC1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#123C46]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#123C46]" />
                Engineering Features
              </span>
            </div>
            <div className="lg:col-span-8 lg:text-right">
              <h2 className="font-heading text-3xl font-bold tracking-tight text-[#123C46] sm:text-4xl">
                Built for Field Performance
              </h2>
              <p className="mt-2 text-sm text-[#3E626A]">
                Core engineering advantages integrated into every {product.name}{" "}
                unit.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {product.keyFeatures.map((feature, idx) => {
              const Icon = featureIcons[idx % featureIcons.length];
              const isFlipped = idx % 2 === 1;
              return (
                <div
                  key={feature}
                  className={`flex min-h-[200px] flex-col justify-between rounded-2xl border border-[#8BCBC1] bg-white p-6 shadow-[0_8px_24px_rgba(18,60,70,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#123C46]/40 hover:shadow-[0_16px_32px_rgba(18,60,70,0.09)] ${isFlipped ? "lg:flex-col-reverse" : ""
                    }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F5F1] text-[#123C46]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="font-heading text-xs font-bold text-[#3E626A]">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className={isFlipped ? "pb-4" : "pt-5"}>
                    <h3 className="font-heading text-base font-bold leading-snug text-[#123C46]">
                      {feature}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#3E626A]">
                      Verified for agricultural, landscape, and turnkey projects.
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Dark Frosted-Glass Photo Impact Banner (Reference "Growing Impact, Harvesting Success") */}
      <section className="pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2px] bg-[#123C46] p-5 sm:p-8 lg:p-12">
            <Image
              src="/images/smart-irrigation.jpg"
              alt="Precision agricultural and landscape water engineering"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#123C46]/75 via-[#123C46]/45 to-transparent" />

            {/* Frosted Dark Glass Card Left */}
            <div className="relative z-10 max-w-xl rounded-[0px] border border-white/20 bg-[#123C46]/65 p-6 text-white backdrop-blur-md sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-heading text-2xl font-bold leading-tight text-white sm:text-3xl">
                    Hydraulic Precision,
                    <br />
                    Built to Last
                  </h2>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/90">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#269A91]" />
                  Key Specs
                </span>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-white/80 sm:text-sm">
                Configured by Design Irrigation engineers for optimal pressure
                uniformity, minimal maintenance, and long-term South India field
                dependability.
              </p>

              {/* 3-Column Metrics inside Frosted Glass Card */}
              <div className="mt-7 grid grid-cols-1 gap-4 border-t border-white/15 pt-5 sm:grid-cols-3">
                {highlightSpecs.map((spec) => (
                  <div key={spec.label}>
                    <p className="font-heading text-lg font-extrabold text-white sm:text-xl line-clamp-1">
                      {spec.value}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-white/75">
                      {spec.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Technical Specifications Rows & Applications Cards (Reference Accordion/Row + Cards Style) */}
      <section className="border-y border-[#8BCBC1] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left: Clean Pill-Row Technical Specifications */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#8BCBC1] bg-[#E8F5F1] px-3.5 py-1.5 text-xs font-semibold text-[#123C46]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#123C46]" />
                Specifications
              </span>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#123C46]">
                Technical Specifications
              </h2>
              <p className="mt-2 text-sm text-[#3E626A]">
                Detailed operating parameters and hardware configurations for{" "}
                {product.name}.
              </p>

              <div className="mt-7 space-y-3">
                {product.specifications.map((spec, idx) => (
                  <div
                    key={spec.label}
                    className="group flex flex-col justify-between gap-2 rounded-2xl border border-[#8BCBC1] bg-[#E8F5F1]/80 px-5 py-4 transition-colors hover:border-[#123C46]/40 hover:bg-white sm:flex-row sm:items-center sm:gap-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white font-heading text-xs font-bold text-[#123C46] ring-1 ring-[#8BCBC1]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-heading text-sm font-bold text-[#123C46]">
                        {spec.label}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 pl-12 sm:pl-0">
                      <span className="text-sm font-medium text-[#3E626A] sm:text-right">
                        {spec.value}
                      </span>
                      <ArrowUpRight className="hidden h-4 w-4 shrink-0 text-[#3E626A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#123C46] sm:block" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Recommended Applications Editorial Card */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#8BCBC1] bg-[#E8F5F1] px-3.5 py-1.5 text-xs font-semibold text-[#123C46]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#123C46]" />
                Applications
              </span>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#123C46]">
                Where It Excels
              </h2>
              <p className="mt-2 text-sm text-[#3E626A]">
                Recommended deployment environments across landscapes &amp; farms.
              </p>

              <div className="mt-7 rounded-3xl border border-[#8BCBC1] bg-[#E8F5F1] p-6 shadow-xs">
                <div className="space-y-3">
                  {product.applications.map((app, idx) => (
                    <div
                      key={app}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#8BCBC1] bg-white px-4 py-3.5 text-sm font-medium text-[#123C46]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#123C46] font-heading text-[11px] font-bold text-white">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{app}</span>
                      </div>
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#176B70]" />
                    </div>
                  ))}
                </div>

                {/* Quick Engineering CTA inside Applications Card */}
                <div className="mt-6 rounded-2xl bg-[#123C46] p-5 text-white">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8BCBC1]">
                    Need Project Sizing?
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                    Share your acreage, crop type, or water source pressure for
                    a tailored {product.name} BOQ.
                  </p>
                  <Link
                    href={`/contact?subject=${encodeURIComponent(
                      `BOQ & Sizing Request: ${product.name}`
                    )}`}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#123C46] transition-colors hover:bg-[#176B70] hover:text-white"
                  >
                    <span>Request Free Consultation</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Compatible & Related Products (Reference "Latest Insights & Tips" Card Style) */}
      {relatedProducts.length > 0 && (
        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#8BCBC1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#123C46]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#123C46]" />
                  Compatible Systems
                </span>
                <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#123C46]">
                  Related &amp; Compatible Products
                </h2>
              </div>

              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full border border-[#8BCBC1] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#123C46] transition-colors hover:border-[#123C46] hover:bg-[#123C46] hover:text-white"
              >
                <span>See All Products</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/products/${rel.slug}`}
                  className="group relative block h-56 overflow-hidden bg-[#E8F5F1] shadow-xs transition-shadow duration-300 hover:shadow-lg sm:h-60"
                >
                    <Image
                      src={rel.image}
                      alt={rel.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-x-0 bottom-0 bg-black/65 px-4 py-3 text-center transition-colors duration-200 group-hover:bg-[#123C46]/92">
                      <h3 className="font-heading text-sm font-bold uppercase tracking-[0.07em] text-white line-clamp-1 sm:text-[15px]">
                        {rel.name}
                      </h3>
                    </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </div>
  );
}
