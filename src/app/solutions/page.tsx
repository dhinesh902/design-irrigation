import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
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
      {/* Top 50/50 Olive Green & Photo Split Hero matching Products, Projects & Contact */}
      <section className="border-b border-[#E6E2D5] bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Deep Olive-Green Editorial Panel */}
          <div className="flex flex-col justify-center bg-[#354E33] px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="mx-auto w-full max-w-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ECC95B]">
                Irrigation Solutions
              </p>
              <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.2rem] leading-[1.08]">
                Complete Water Delivery Architectures for Every Scale
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
                Explore our six core solution suites—engineered from intake
                filtration and pumping to precision field emission and smart
                control.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-white">
                <span className="rounded-full bg-[#607D4F] px-3.5 py-1.5">
                  {solutions.length} Core Solution Suites
                </span>
                <span className="rounded-full bg-white/15 px-3.5 py-1.5">
                  Turnkey Design &amp; Execution
                </span>
              </div>
            </div>
          </div>

          {/* Right Full-Bleed Solutions Photo */}
          <div className="relative min-h-[260px] sm:min-h-[340px] lg:min-h-[400px]">
            <Image
              src="/images/solutions/agricultural.jpg"
              alt="Complete agricultural and landscape irrigation solutions"
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Quick Anchor Navigation */}
      <div className="sticky top-[78px] z-30 border-b border-[#E6E2D5] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {solutions.map((sol, idx) => (
            <a
              key={sol.slug}
              href={`#${sol.slug}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-md border border-[#E6E2D5] bg-[#FAF8F2] px-3.5 py-2 text-xs font-semibold text-[#2F462F] transition-colors hover:border-[#354E33] hover:bg-[#354E33] hover:text-white"
            >
              <span className="font-heading text-[10px] font-bold text-[#D6B13A]">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{sol.title}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Dedicated Solution Sections */}
      <div className="divide-y divide-[#E6E2D5]">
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
                isEven ? "bg-white" : "bg-[#FAF8F2]"
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
                  {/* Hero Image with Offset Olive & Gold Corner Accents */}
                  <div
                    className={`lg:col-span-6 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="relative mx-auto max-w-xl lg:max-w-none">
                      <div
                        aria-hidden="true"
                        className="absolute -right-3 -top-3 h-28 w-44 rounded-lg bg-[#354E33] sm:h-36 sm:w-52"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute -bottom-3 -left-3 h-28 w-44 rounded-lg bg-[#D6B13A] sm:h-36 sm:w-52"
                      />
                      <div className="relative h-72 w-full overflow-hidden rounded-lg bg-[#FAF8F2] shadow-lg sm:h-[420px]">
                        <Image
                          src={solution.heroImage}
                          alt={solution.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                        <span className="absolute left-4 top-4 rounded bg-[#354E33]/90 px-3 py-1 font-heading text-xs font-bold tracking-wider text-[#ECC95B] backdrop-blur-xs">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Overview & Benefits */}
                  <div
                    className={`lg:col-span-6 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#607D4F]">
                      <span className="h-[2px] w-7 bg-[#D6B13A]" />
                      <span>{solution.highlightTag}</span>
                    </div>

                    <h2 className="mt-3 font-heading text-3xl font-bold text-[#2F462F] sm:text-4xl">
                      {solution.title}
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-[#5A6558]">
                      {solution.overview}
                    </p>

                    <div className="mt-6">
                      <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#2F462F]">
                        Key System Benefits
                      </h3>
                      <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {solution.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className={`flex items-start gap-2.5 rounded-lg border border-[#E6E2D5] p-3 text-xs leading-relaxed text-[#1D2D1B] sm:text-sm ${
                              isEven ? "bg-[#FAF8F2]" : "bg-white"
                            }`}
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B13A]" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#2F462F]">
                        Primary Applications
                      </h3>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {solution.applications.map((app) => (
                          <span
                            key={app}
                            className="rounded-md border border-[#E6E2D5] bg-white px-3 py-1.5 text-xs font-medium text-[#1D2D1B]"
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
                        className="inline-flex items-center gap-2.5 rounded-md bg-[#ECC95B] px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.15em] text-[#1D2D1B] shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#F5D673]"
                      >
                        <span>Request {solution.title} Consultation</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Recommended Products matching Home & Products Overlay Cards */}
                {recommendedProducts.length > 0 && (
                  <div className="mt-14 rounded-xl border border-[#E6E2D5] bg-white p-6 shadow-xs sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFECE2] pb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="h-[3px] w-7 rounded-full bg-[#ECC95B]" />
                        <h3 className="font-heading text-lg font-bold text-[#2F462F]">
                          Recommended Products for {solution.title}
                        </h3>
                      </div>
                      <Link
                        href="/products"
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#607D4F] hover:text-[#2F462F]"
                      >
                        <span>Explore Full Catalog</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                      {recommendedProducts.map((prod) => (
                        <Link
                          key={prod.id}
                          href={`/products/${prod.slug}`}
                          className="group relative block h-44 overflow-hidden bg-[#F3F2EE] shadow-xs transition-shadow duration-300 hover:shadow-md"
                        >
                          <Image
                            src={prod.image}
                            alt={prod.name}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="absolute left-2.5 top-2.5 rounded bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2F462F]">
                            {prod.categoryName}
                          </span>
                          <div className="absolute inset-x-0 bottom-0 bg-black/65 px-3 py-2.5 text-center transition-colors duration-200 group-hover:bg-[#354E33]/92">
                            <p className="font-heading text-xs font-bold uppercase tracking-[0.06em] text-white line-clamp-1">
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
