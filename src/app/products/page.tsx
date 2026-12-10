import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ProductCatalogClient } from "@/components/products/ProductCatalogClient";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "Products Catalog",
  description:
    "Browse Design Irrigation sprinklers, drip irrigation systems, smart controllers, valves, filters, pumps, pipes, fittings, and automation sensors.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product Catalog"
        title="Engineered Irrigation Products for Every Application"
        description="Filter across eight integrated hardware categories—designed to deliver uniform flow, long service life, and smart water conservation."
        image="/images/solutions/sprinkler.jpg"
        breadcrumbs={[{ label: "Products" }]}
      />

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#4B5563]">
            Loading product catalog...
          </div>
        }
      >
        <ProductCatalogClient />
      </Suspense>

      <CtaBanner
        heading="Need Help Selecting the Right Components?"
        description="Contact our technical team for bill-of-materials assistance and site-specific hydraulic recommendations."
        buttonText="Request a Product Quote"
        buttonHref="/contact?subject=Product%20Quote"
      />
    </>
  );
}
