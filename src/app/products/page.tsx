import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductCatalogClient } from "@/components/products/ProductCatalogClient";

export const metadata: Metadata = {
  title: "Products Catalog",
  description:
    "Explore Design Irrigation's complete product range: sprinklers, rotors, MP Rotators, dripline, Hydrawise controllers, valves, filters, pumps, HDPE pipes, fittings, and smart sensors.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#4B5563]">
          Loading product catalog...
        </div>
      }
    >
      <ProductCatalogClient />
    </Suspense>
  );
}
