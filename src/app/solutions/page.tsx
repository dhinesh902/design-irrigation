import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { solutions } from "@/data/solutions";
import { getProductBySlug } from "@/data/products";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore Design Irrigation solutions across agricultural irrigation, drip irrigation, sprinkler systems, landscape irrigation, smart automation, and water management.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Irrigation Solutions"
        title="Complete Water Delivery Architectures for Every Scale"
        description="Explore our six core solution suites—engineered from intake filtration and pumping to precision field emission and smart control."
        image="/images/solutions/agricultural.jpg"
        breadcrumbs={[{ label: "Solutions" }]}
      />

      {/* Quick Anchor Navigation */}
      <div className="sticky top-[72px] z-30 border-b border-[#E2EBE2] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {solutions.map((sol) => (
            <a
              key={sol.slug}
              href={`#${sol.slug}`}
              className="shrink-0 rounded-full border border-[#E2EBE2] bg-[#F5F8F5] px-4 py-1.5 text-xs font-semibold text-[#14532D] hover:bg-[#14532D] hover:text-white transition-colors"
            >
              {sol.title}
            </a>
          ))}
        </div>
      </div>

      {/* Dedicated Solution Sections */}
      <div className="divide-y divide-[#E2EBE2]">
        {solutions.map((solution, index) => {
          const recommendedProducts = solution.recommendedProductSlugs
            .map((s) => getProductBySlug(s))
            .filter((p): p is NonNullable<typeof p> => Boolean(p));

          const isEven = index % 2 === 0;

          return (
            <section
              key={solution.slug}
              id={solution.slug}
              className={`scroll-mt-32 py-16 lg:py-24 ${
                isEven ? "bg-white" : "bg-[#F5F8F5]/65"
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                  {/* Hero Image */}
                  <div
                    className={`lg:col-span-6 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="relative h-72 sm:h-[420px] w-full overflow-hidden rounded-2xl border border-[#E2EBE2] shadow-md">
                      <Image
                        src={solution.heroImage}
                        alt={solution.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Overview & Benefits */}
                  <div
                    className={`lg:col-span-6 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <span className="inline-block rounded-full bg-[#168AAD]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#168AAD]">
                      {solution.highlightTag}
                    </span>
                    <h2 className="mt-3 font-heading text-3xl font-bold text-[#14532D] sm:text-4xl">
                      {solution.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
                      {solution.overview}
                    </p>

                    <div className="mt-6">
                      <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#14532D]">
                        Key System Benefits
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {solution.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2.5 text-sm text-[#1F2937]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22A447]" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#14532D]">
                        Primary Applications
                      </h3>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {solution.applications.map((app) => (
                          <span
                            key={app}
                            className="rounded-lg border border-[#D4E2D6] bg-white px-3 py-1.5 text-xs font-medium text-[#1F2937]"
                          >
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8">
                      <Link
                        href={`/contact?subject=${encodeURIComponent(
                          `Solution Enquiry: ${solution.title}`
                        )}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0F3F22] transition-colors"
                      >
                        Request {solution.title} Consultation
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Recommended Products */}
                {recommendedProducts.length > 0 && (
                  <div className="mt-12 rounded-2xl border border-[#E2EBE2] bg-white p-6 sm:p-8 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-heading text-lg font-bold text-[#14532D]">
                        Recommended Products for {solution.title}
                      </h3>
                      <Link
                        href="/products"
                        className="text-xs font-semibold text-[#168AAD] hover:text-[#14532D]"
                      >
                        Explore Full Catalog
                      </Link>
                    </div>
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {recommendedProducts.map((prod) => (
                        <Link
                          key={prod.id}
                          href={`/products/${prod.slug}`}
                          className="group flex items-center gap-3.5 rounded-xl border border-[#E2EBE2] bg-[#F5F8F5]/60 p-3 hover:border-[#22A447] hover:bg-white transition-all"
                        >
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white">
                            <Image
                              src={prod.image}
                              alt={prod.name}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#168AAD]">
                              {prod.categoryName}
                            </p>
                            <p className="truncate text-sm font-bold text-[#14532D] group-hover:text-[#22A447]">
                              {prod.name}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <CtaBanner />
    </>
  );
}
