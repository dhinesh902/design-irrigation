import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  Sprout,
  Cpu,
  SlidersHorizontal,
  Filter,
  Gauge,
  Wrench,
  Radio,
} from "lucide-react";
import { getFeaturedProducts, productCategories } from "@/data/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

const categoryIcons: Record<string, React.ReactNode> = {
  sprinklers: <Droplets className="h-4 w-4" />,
  "drip-systems": <Sprout className="h-4 w-4" />,
  controllers: <Cpu className="h-4 w-4" />,
  valves: <SlidersHorizontal className="h-4 w-4" />,
  filters: <Filter className="h-4 w-4" />,
  pumps: <Gauge className="h-4 w-4" />,
  "pipes-fittings": <Wrench className="h-4 w-4" />,
  "sensors-automation": <Radio className="h-4 w-4" />,
};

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
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#14532D] py-2 pl-5 pr-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1B7F37] transition-colors"
          >
            <span>Full Product Catalog</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#14532D]">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>

        {/* Category Quick Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {productCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E2D6] bg-white px-4 py-1.5 text-xs font-semibold text-[#14532D] hover:border-[#22A447] hover:bg-[#14532D] hover:text-white transition-colors"
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {/* 8 Featured Product Cards (1 per category) */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, idx) => (
            <Reveal key={product.id} delay={idx * 0.05}>
              <Link
                href={`/products/${product.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE7DD] bg-white shadow-[0_8px_26px_rgba(20,83,45,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#22A447]/65 hover:shadow-[0_16px_36px_rgba(20,83,45,0.12)]"
              >
                {/* Top Photo with Curved White Bottom Cutout & Floating Icon Badge */}
                <div className="relative h-48 w-full overflow-hidden bg-[#F5F8F5]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#168AAD] shadow-xs backdrop-blur-xs">
                    {product.categoryName}
                  </span>

                  {/* Curved White Bottom Transition */}
                  <svg
                    viewBox="0 0 320 36"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 -bottom-px h-7 w-full"
                  >
                    <path
                      d="M0,26 C95,2 225,2 320,26 L320,36 L0,36 Z"
                      fill="#FFFFFF"
                    />
                  </svg>

                  {/* Circular Category Icon perched on the curve */}
                  <div className="absolute bottom-1 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF7ED] text-[#1B7F37] ring-4 ring-white shadow-sm transition-colors group-hover:bg-[#22A447] group-hover:text-white">
                    {categoryIcons[product.categorySlug] ?? (
                      <Droplets className="h-4 w-4" />
                    )}
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between px-5 pb-5 pt-2">
                  <div>
                    <h3 className="font-heading text-base font-bold leading-snug text-[#111827] group-hover:text-[#14532D] transition-colors">
                      {product.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4B5563]">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#F0F5F0] pt-3.5 text-xs font-semibold text-[#1B7F37]">
                    <span>View Product</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EAF7ED] text-[#1B7F37] transition-colors group-hover:bg-[#14532D] group-hover:text-white">
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
