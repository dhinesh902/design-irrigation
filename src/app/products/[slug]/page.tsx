import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/data/products";
import { ProductDetailsClient } from "@/components/products/ProductDetailsClient";
import {
  ProductDetailsView,
  type NormalizedProductDetails,
} from "@/components/products/ProductDetailsView";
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
    return {
      title: "Product Details",
      description:
        "Detailed hydraulic specifications, features, and compatible irrigation hardware from Design Irrigation.",
    };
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
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ id?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;

  const queryId = sp.id ? Number(sp.id) : NaN;
  const slugNumericId = /^\d+$/.test(slug) ? Number(slug) : NaN;
  const apiProductId =
    Number.isFinite(queryId) && queryId > 0
      ? queryId
      : Number.isFinite(slugNumericId) && slugNumericId > 0
      ? slugNumericId
      : null;

  if (apiProductId !== null) {
    return <ProductDetailsClient key={apiProductId} productId={apiProductId} />;
  }

  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const relatedProducts = product.relatedSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const normalizedData: NormalizedProductDetails = {
    id: product.id,
    slug: product.slug,
    name: product.name,
    categorySlug: product.categorySlug,
    categoryName: product.categoryName,
    categoryHref: `/products?category=${product.categorySlug}`,
    shortDescription: product.shortDescription,
    overview: product.overview,
    image: product.image,
    galleryImages: [product.image],
    featured: product.featured,
    keyFeatures: product.keyFeatures,
    specifications: product.specifications,
    applications: product.applications,
    datasheetSummary: product.datasheetSummary,
    relatedProducts: relatedProducts.map((rel) => ({
      id: rel.id,
      href: `/products/${rel.slug}`,
      name: rel.name,
      image: rel.image,
      shortDescription: rel.shortDescription,
    })),
  };

  return <ProductDetailsView data={normalizedData} />;
}
