import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProducts, productCategories } from "@/data/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function FeaturedProducts() {
  const featured = getFeaturedProducts();

  return (
    <section className="bg-[#F5F8F5] py-20 lg:py-24 border-y border-[#E2EBE2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Products"
            title="Precision-Engineered Irrigation Hardware"
            description="Explore field-proven sprinklers, pressure-compensating driplines, smart controllers, valves, filtration units, and pumping systems."
          />
          <Link
            href="/products"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F3F22] transition-colors"
          >
            Full Product Catalog
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Category Quick Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {productCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className="rounded-full border border-[#D4E2D6] bg-white px-4 py-1.5 text-xs font-semibold text-[#14532D] hover:border-[#22A447] hover:bg-[#14532D] hover:text-white transition-colors"
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {/* 8 Featured Product Cards (1 per category) */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, idx) => (
            <Reveal key={product.id} delay={idx * 0.05}>
              <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E2EBE2] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#22A447]/60 hover:shadow-md">
                <Link
                  href={`/products/${product.slug}`}
                  className="relative h-48 w-full overflow-hidden bg-[#F5F8F5]"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#168AAD]">
                      {product.categoryName}
                    </span>
                    <h3 className="mt-1.5 font-heading text-lg font-bold text-[#14532D]">
                      <Link
                        href={`/products/${product.slug}`}
                        className="hover:text-[#22A447] transition-colors"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#4B5563]">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#F0F5F0]">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#14532D]/20 bg-[#F5F8F5] px-4 py-2 text-sm font-semibold text-[#14532D] group-hover:bg-[#14532D] group-hover:text-white transition-colors"
                    >
                      View Product
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
