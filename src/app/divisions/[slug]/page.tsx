import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Compass,
  Droplets,
  Gauge,
  Layers,
  MessageCircle,
  MessageSquare,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import { divisions, getDivisionBySlug } from "@/data/divisions";
import { getProductBySlug } from "@/data/products";
import { CtaBanner } from "@/components/home/CtaBanner";
import { getWhatsAppHref, siteConfig } from "@/config/site";

export async function generateStaticParams() {
  return divisions.map((division) => ({
    slug: division.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const division = getDivisionBySlug(slug);
  if (!division) {
    return { title: "Division Not Found" };
  }
  return {
    title: division.title,
    description: division.shortDescription,
    openGraph: {
      title: `${division.title} | ${siteConfig.name}`,
      description: division.shortDescription,
      images: [division.heroImage],
    },
  };
}

const capabilityIcons = [Droplets, Sprout, Gauge, ShieldCheck];

export default async function DivisionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const division = getDivisionBySlug(slug);

  if (!division) {
    notFound();
  }

  const recommendedProducts = division.recommendedProductSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const whatsappHref = getWhatsAppHref(
    `Hello Design Irrigation team, I would like consultation and system design details for ${division.title}.`
  );

  return (
    <div className="bg-white text-[#1D2D1B]">
      {/* Breadcrumb + Quick Sibling Division Switcher Strip */}
      <div className="border-b border-[#E6E2D5] bg-[#FAF8F2]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#5A6558]"
          >
            <Link href="/" className="transition-colors hover:text-[#2F462F]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href="/solutions"
              className="transition-colors hover:text-[#2F462F]"
            >
              Divisions
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#2F462F]">
              {division.title}
            </span>
          </nav>

          {/* Quick Division Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {divisions.map((item) => {
              const isCurrent = item.slug === division.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/divisions/${item.slug}`}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors ${
                    isCurrent
                      ? "bg-[#354E33] text-[#ECC95B] shadow-2xs"
                      : "border border-[#E2DEC9] bg-white text-[#2F462F] hover:border-[#354E33]"
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* 1. Asymmetric Olive-Forest Architectural Hero with Offset Layered Photo */}
      <section className="relative overflow-hidden bg-[#2F462F] py-16 text-white lg:py-24">
        {/* Subtle Botanical SVG Motif */}
        <svg
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 top-6 h-52 w-52 text-white/10"
        >
          <path
            d="M25 160C50 88 100 48 175 30C150 108 105 148 25 160Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M25 160C80 112 125 76 175 30"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Editorial Typography + CTAs */}
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ECC95B] backdrop-blur-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ECC95B]" />
                {division.eyebrow}
              </p>

              <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                {division.title}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                {division.shortDescription}
              </p>

              {/* Micro-Badges Row */}
              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-white/90">
                <span className="rounded-full bg-[#607D4F]/85 px-3.5 py-1.5">
                  South India Turnkey Design
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5">
                  {division.highlights.length} Core Capabilities
                </span>
              </div>

              {/* Dual Hero Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href={`/contact?subject=${encodeURIComponent(
                    `Division Consultation: ${division.title}`
                  )}`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#ECC95B] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.15em] text-[#1D2D1B] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#F5D673]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Request Consultation</span>
                </Link>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#1D2D1B]"
                >
                  <MessageCircle className="h-4 w-4 text-[#ECC95B]" />
                  <span>WhatsApp Engineers</span>
                </a>
              </div>
            </div>

            {/* Right Asymmetric Offset Frame Photo + Floating Info Card */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute -right-3 -top-3 h-32 w-44 rounded-xl bg-[#607D4F] sm:h-40 sm:w-56"
                />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -left-3 h-32 w-44 rounded-xl bg-[#D6B13A] sm:h-40 sm:w-56"
                />

                <div className="relative h-80 w-full overflow-hidden rounded-2xl border border-white/15 bg-[#1D3520] shadow-2xl sm:h-[430px]">
                  <Image
                    src={division.heroImage}
                    alt={division.title}
                    fill
                    preload
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#132617]/75 via-transparent to-transparent" />

                  {/* Bottom Floating White Architectural Inset Badge */}
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/95 p-4 text-[#1D2D1B] shadow-lg backdrop-blur-xs">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#637D3B]">
                        Specialized Division
                      </p>
                      <p className="mt-0.5 font-heading text-sm font-extrabold text-[#2F462F]">
                        {division.title} &amp; Automation
                      </p>
                    </div>
                    <Link
                      href="/projects"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#354E33] px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-[#ECC95B] transition-colors hover:bg-[#243922]"
                    >
                      <span>Projects</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Clean White Split Editorial Statement + Applications Band */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Vertical Editorial Photo + Metric Badge */}
            <div className="lg:col-span-5">
              <div className="relative h-80 overflow-hidden rounded-2xl border border-[#E6E2D5] bg-[#FAF8F2] shadow-sm sm:h-[440px]">
                <Image
                  src="/images/smart-irrigation.jpg"
                  alt={`${division.title} hydraulic design`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#132617]/75 via-transparent to-transparent" />

                <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/20 bg-[#1D3520]/85 p-4 text-white backdrop-blur-md">
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#ECC95B]">
                    <Compass className="h-3.5 w-3.5" />
                    <span>Turnkey Engineering Workflow</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/85">
                    Site survey, CAD zoning, filtration sizing, trenching, and
                    preventive maintenance under one roof.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Editorial Statement + Applications Pills */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#2F462F]">
                <span className="h-[2px] w-7 bg-[#D6B13A]" />
                <span>Division Overview</span>
              </div>

              <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-[#2F462F] sm:text-3xl lg:text-[2.2rem]">
                Precision Delivery for {division.title}
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#5A6558]">
                {division.overview}
              </p>

              {/* Deployment Sectors 2-Column Grid */}
              <div className="mt-8 border-t border-[#ECE8DA] pt-7">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2F462F]">
                  <Layers className="h-4 w-4 text-[#637D3B]" />
                  <span>Where We Deploy {division.title}</span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {division.applications.map((app) => (
                    <div
                      key={app}
                      className="flex items-start gap-3 rounded-xl border border-[#E6E2D5] bg-[#FAF8F2] p-4 transition-colors hover:border-[#637D3B]/50"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B13A]" />
                      <span className="text-sm font-medium leading-snug text-[#1D2D1B]">
                        {app}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Stylish Capabilities Showcase on Warm Cream Band (Hover-Dark Olive Flip Cards) */}
      <section className="border-y border-[#ECE8DA] bg-[#FAF8F2] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-10">
            <div>
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#2F462F]">
                <span className="h-[2px] w-7 bg-[#D6B13A]" />
                <span>Core Strengths</span>
              </div>
              <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#2F462F] sm:text-3xl">
                Key {division.title} Capabilities
              </h2>
            </div>

            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 rounded-md border border-[#E2DEC9] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#2F462F] transition-colors hover:border-[#ECC95B] hover:bg-[#ECC95B] hover:text-[#1D2D1B]"
            >
              <span>All Solutions</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {division.highlights.map((item, idx) => {
              const Icon = capabilityIcons[idx % capabilityIcons.length];
              return (
                <div
                  key={item.title}
                  className="group flex flex-col justify-between rounded-xl border border-[#E6E2D5] border-t-[3px] border-t-[#ECC95B] bg-white p-7 shadow-[0_10px_28px_rgba(29,45,27,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#2F462F] hover:bg-[#2F462F] hover:shadow-[0_18px_38px_rgba(29,45,27,0.16)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FAF8F2] text-[#354E33] transition-colors duration-300 group-hover:bg-white/10 group-hover:text-[#ECC95B]">
                        <Icon className="h-6 w-6" strokeWidth={1.6} />
                      </span>
                      <span className="font-heading text-xs font-extrabold tracking-wider text-[#8B9687] group-hover:text-[#ECC95B]">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-6 font-heading text-lg font-bold text-[#1D2D1B] transition-colors duration-300 group-hover:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#5A6558] transition-colors duration-300 group-hover:text-white/80">
                      {item.detail}
                    </p>
                  </div>

                  <div className="mt-6 h-[2px] w-10 bg-transparent transition-all duration-300 group-hover:w-16 group-hover:bg-[#ECC95B]" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Featured Equipment matching Home Page Product Card Style */}
      {recommendedProducts.length > 0 && (
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#2F462F]">
                  <span className="h-[2px] w-7 bg-[#D6B13A]" />
                  <span>Featured Hardware</span>
                </div>
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#2F462F] sm:text-3xl">
                  Recommended Products for {division.title}
                </h2>
              </div>

              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-md border border-[#E2DEC9] bg-[#FAF8F2] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#2F462F] transition-colors hover:border-[#ECC95B] hover:bg-[#ECC95B] hover:text-[#1D2D1B]"
              >
                <span>View All Products</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {recommendedProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group relative block h-56 overflow-hidden bg-[#F3F2EE] shadow-xs transition-shadow duration-300 hover:shadow-lg sm:h-60"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-x-0 bottom-0 bg-black/65 px-4 py-3 text-center transition-colors duration-200 group-hover:bg-[#354E33]/92">
                    <h3 className="font-heading text-sm font-bold uppercase tracking-[0.07em] text-white line-clamp-1 sm:text-[15px]">
                      {product.name}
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
