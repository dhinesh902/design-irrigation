import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  MessageSquare,
} from "lucide-react";
import { getProductBySlug, products } from "@/data/products";
import { DownloadDatasheetButton } from "@/components/products/DownloadDatasheetButton";
import { CtaBanner } from "@/components/home/CtaBanner";
import { siteConfig } from "@/config/site";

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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* Breadcrumb header */}
      <div className="border-b border-[#E2EBE2] bg-[#F5F8F5]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-4 py-4 text-xs font-medium text-[#4B5563] sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-[#14532D]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/products" className="hover:text-[#14532D]">
            Products
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            href={`/products?category=${product.categorySlug}`}
            className="hover:text-[#14532D]"
          >
            {product.categoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-[#14532D]">{product.name}</span>
        </div>
      </div>

      {/* Main Product Detail */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Large Product Image */}
          <div className="lg:col-span-6">
            <div className="relative h-80 sm:h-[460px] w-full overflow-hidden rounded-2xl border border-[#E2EBE2] bg-[#F5F8F5] shadow-sm">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Overview & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#F5F8F5] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#168AAD] border border-[#E2EBE2]">
              {product.categoryName}
            </div>
            <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#14532D] sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
              Model Series: {product.id.toUpperCase()}
            </p>
            <p className="mt-5 text-base leading-relaxed text-[#4B5563]">
              {product.overview}
            </p>

            {/* Key Features */}
            <div className="mt-7">
              <h2 className="font-heading text-base font-bold text-[#14532D]">
                Key Engineering Features
              </h2>
              <ul className="mt-3 space-y-2.5">
                {product.keyFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-[#1F2937]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22A447]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/contact?subject=${encodeURIComponent(
                  `Enquiry: ${product.name}`
                )}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#14532D] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#0F3F22] transition-colors"
              >
                <MessageSquare className="h-4 w-4" />
                Send Product Enquiry
              </Link>
              <DownloadDatasheetButton product={product} />
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications & Applications */}
      <section className="border-y border-[#E2EBE2] bg-[#F5F8F5] py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold text-[#14532D]">
              Technical Specifications & Sizing Basis
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              Exact hydraulic dimensions, flow curves, and thread options are
              configured to match site operating pressure and zoning design.
            </p>

            <div className="mt-6 overflow-hidden rounded-xl border border-[#E2EBE2] bg-white">
              <dl className="divide-y divide-[#E2EBE2]">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-3 sm:gap-4"
                  >
                    <dt className="text-sm font-semibold text-[#14532D]">
                      {spec.label}
                    </dt>
                    <dd className="text-sm text-[#4B5563] sm:col-span-2">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-heading text-2xl font-bold text-[#14532D]">
              Recommended Applications
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              Common deployment environments for the {product.name}:
            </p>
            <div className="mt-6 rounded-xl border border-[#E2EBE2] bg-white p-6 space-y-3">
              {product.applications.map((app) => (
                <div
                  key={app}
                  className="flex items-center gap-3 rounded-lg bg-[#F5F8F5] px-4 py-3 text-sm font-medium text-[#1F2937]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#22A447]" />
                  {app}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-2xl font-bold text-[#14532D]">
                Compatible & Related Products
              </h2>
              <Link
                href="/products"
                className="text-sm font-semibold text-[#168AAD] hover:text-[#14532D]"
              >
                View All Products
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/products/${rel.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#E2EBE2] bg-white shadow-sm hover:border-[#22A447]/60 hover:shadow-md transition-all"
                >
                  <div className="relative h-44 w-full overflow-hidden bg-[#F5F8F5]">
                    <Image
                      src={rel.image}
                      alt={rel.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#168AAD]">
                      {rel.categoryName}
                    </span>
                    <h3 className="mt-1 font-heading text-base font-bold text-[#14532D] group-hover:text-[#22A447]">
                      {rel.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs text-[#4B5563]">
                      {rel.shortDescription}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D]">
                      View Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </>
  );
}
