import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryProductsClient } from "@/components/products/CategoryProductsClient";

export const metadata: Metadata = {
  title: "Category Products",
  description:
    "Browse irrigation products filtered by category with specifications, warranty, and technical datasheets from Design Irrigation.",
};

export default async function CategoryProductsPage({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}) {
  const { categoryId } = await params;
  const numericId = /^\d+$/.test(categoryId) ? Number(categoryId) : NaN;

  if (!Number.isFinite(numericId) || numericId <= 0) {
    notFound();
  }

  return <CategoryProductsClient key={numericId} categoryId={numericId} />;
}
