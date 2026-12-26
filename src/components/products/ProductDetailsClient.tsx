"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, AlertCircle } from "lucide-react";
import {
  apiService,
  resolveCategoryHref,
  resolveMediaUrl,
  type ProductDetailsItem,
  type ProductDetailsResponseData,
  type RelatedProductItem,
} from "@/services/apiService";
import {
  ProductDetailsView,
  type NormalizedProductDetails,
} from "@/components/products/ProductDetailsView";

function unwrapJsonValue(value: unknown, maxDepth = 3): unknown {
  let current: unknown = value;
  for (let i = 0; i < maxDepth; i++) {
    if (typeof current !== "string") break;
    const trimmed = current.trim();
    if (!trimmed) return "";
    try {
      const parsed = JSON.parse(trimmed);
      if (parsed === current) break;
      current = parsed;
    } catch {
      break;
    }
  }
  return current;
}

function parseStringArray(value: unknown): string[] {
  const unwrapped = unwrapJsonValue(value);
  if (Array.isArray(unwrapped)) {
    return unwrapped.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof unwrapped !== "string") return [];
  const trimmed = unwrapped.trim();
  if (!trimmed) return [];

  return trimmed
    .split(/\r?\n|,/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function formatSpecLabel(rawKey: string): string {
  const spaced = rawKey
    .replace(/[_-]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .trim();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function parseSpecifications(
  product: ProductDetailsItem
): { label: string; value: string }[] {
  const rows: { label: string; value: string }[] = [];

  if (product.radius) {
    rows.push({ label: "Coverage Radius", value: String(product.radius).trim() });
  }
  if (product.precipitationrate) {
    rows.push({
      label: "Precipitation Rate",
      value: String(product.precipitationrate).trim(),
    });
  }
  if (product.warranty) {
    rows.push({ label: "Warranty", value: String(product.warranty).trim() });
  }

  const unwrapped = unwrapJsonValue(product.specifications);

  if (Array.isArray(unwrapped)) {
    unwrapped.forEach((entry) => {
      if (typeof entry === "object" && entry !== null) {
        const obj = entry as Record<string, unknown>;
        if ("label" in obj && "value" in obj) {
          rows.push({
            label: formatSpecLabel(String(obj.label)),
            value: String(obj.value ?? "").trim(),
          });
        } else if ("name" in obj && "value" in obj) {
          rows.push({
            label: formatSpecLabel(String(obj.name)),
            value: String(obj.value ?? "").trim(),
          });
        } else {
          Object.entries(obj).forEach(([k, v]) => {
            if (v !== null && v !== undefined && String(v).trim() !== "") {
              rows.push({ label: formatSpecLabel(k), value: String(v).trim() });
            }
          });
        }
      } else if (entry !== null && entry !== undefined && String(entry).trim()) {
        rows.push({ label: "Specification", value: String(entry).trim() });
      }
    });
  } else if (typeof unwrapped === "object" && unwrapped !== null) {
    Object.entries(unwrapped as Record<string, unknown>).forEach(([key, val]) => {
      if (val !== null && val !== undefined && String(val).trim() !== "") {
        rows.push({
          label: formatSpecLabel(key),
          value: String(val).trim(),
        });
      }
    });
  } else if (typeof unwrapped === "string" && unwrapped.trim()) {
    rows.push({ label: "Specifications", value: unwrapped.trim() });
  }

  return rows;
}

function mapApiDetailsToView(
  rawPayload: unknown
): NormalizedProductDetails | null {
  if (!rawPayload || typeof rawPayload !== "object") return null;

  const payloadObj = rawPayload as Partial<ProductDetailsResponseData> & {
    relatedProducts?: RelatedProductItem[];
  };
  const product =
    payloadObj.product ||
    ("id" in payloadObj && "productname" in payloadObj
      ? (payloadObj as unknown as ProductDetailsItem)
      : undefined);

  if (!product) return null;

  const relatedRaw =
    payloadObj.relatedproducts ?? payloadObj.relatedProducts ?? [];

  const categoryName =
    product.category?.categoryname || "Irrigation Products";
  const categoryHref = resolveCategoryHref(categoryName);

  const primaryImage = resolveMediaUrl(product.thumnailimage);
  const extraImages = parseStringArray(product.productimages).map((img) =>
    resolveMediaUrl(img)
  );
  const galleryImages = Array.from(new Set([primaryImage, ...extraImages]));

  return {
    id: String(product.id),
    slug: String(product.id),
    name: product.productname || "Irrigation Product",
    categorySlug: String(product.categoryid ?? ""),
    categoryName,
    categoryHref,
    shortDescription: product.shortdescription || product.description || "",
    overview: product.description || product.shortdescription || "",
    image: primaryImage,
    galleryImages,
    featured: false,
    keyBenefits: product.keybenefits || "",
    keyFeatures: parseStringArray(product.features),
    specifications: parseSpecifications(product),
    applications: [],
    datasheetSummary:
      product.keybenefits ||
      `Engineered for ${categoryName.toLowerCase()} reliability.`,
    relatedProducts: (Array.isArray(relatedRaw) ? relatedRaw : [])
      .filter((rel) => !rel.status || rel.status.toLowerCase() === "active")
      .map((rel) => ({
        id: String(rel.id),
        href: `/products/${rel.id}`,
        name: rel.productname,
        image: resolveMediaUrl(rel.thumnailimage),
        shortDescription: rel.shortdescription || "",
        radius: rel.radius || "",
        precipitationRate: rel.precipitationrate || "",
        warranty: rel.warranty || "",
      })),
  };
}

export function ProductDetailsClient({ productId }: { productId: number }) {
  const [result, setResult] = useState<{
    productId: number;
    details: NormalizedProductDetails | null;
    error: string | null;
  } | null>(null);

  useEffect(() => {
    let active = true;

    apiService
      .getProductDetails(productId)
      .then((data) => {
        if (!active) return;
        const normalized = mapApiDetailsToView(data);
        if (!normalized) {
          setResult({
            productId,
            details: null,
            error: "Product details were not found.",
          });
        } else {
          setResult({ productId, details: normalized, error: null });
          document.title = `${normalized.name} | Design Irrigation`;
        }
      })
      .catch((error) => {
        if (!active) return;
        setResult({
          productId,
          details: null,
          error:
            error instanceof Error
              ? error.message
              : "Unable to load product details.",
        });
      });

    return () => {
      active = false;
    };
  }, [productId]);

  const isLoading = result === null || result.productId !== productId;

  if (isLoading) {
    return (
      <div className="bg-[#F2F7FA] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="h-[420px] animate-pulse rounded-[2px] bg-[#26619C]/15" />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="h-36 animate-pulse rounded-2xl bg-white" />
            <div className="h-36 animate-pulse rounded-2xl bg-white" />
            <div className="h-36 animate-pulse rounded-2xl bg-white" />
          </div>
        </div>
      </div>
    );
  }

  if (result.error || !result.details) {
    return (
      <div className="bg-[#F2F7FA] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl rounded-2xl border border-[#CBE3F2] bg-white p-8 text-center shadow-sm">
          <AlertCircle className="mx-auto h-10 w-10 text-[#0076B6]" />
          <h1 className="mt-4 font-heading text-2xl font-bold text-[#0F172A]">
            Unable to Load Product Details
          </h1>
          <p className="mt-2 text-sm text-[#0F172A]">
            {result.error ||
              "Please check that the product exists and try again."}
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#26619C] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#0076B6]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Products</span>
          </Link>
        </div>
      </div>
    );
  }

  return <ProductDetailsView key={result.details.id} data={result.details} />;
}
