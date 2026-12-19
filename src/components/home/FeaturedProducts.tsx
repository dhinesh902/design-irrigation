"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProducts, productCategories } from "@/data/products";
import { solutions } from "@/data/solutions";

export function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState<"products" | "solutions">(
    "products"
  );
  const featured = getFeaturedProducts();

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean Split Tab Bar matching Reference Image 1 (PRODUCTS | SOLUTIONS) */}
        <div
          role="tablist"
          aria-label="Browse Products and Solutions"
          className="grid grid-cols-2 border-b-2 border-[#354E33]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "products"}
            onClick={() => setActiveTab("products")}
            className={`relative py-4 text-center font-heading text-xs font-semibold uppercase tracking-[0.18em] transition-colors sm:text-sm ${
              activeTab === "products"
                ? "bg-[#354E33] text-white"
                : "bg-[#F2F1EE] text-[#2D2D2D] hover:bg-[#E7E5DF]"
            }`}
          >
            Products
            {activeTab === "products" && (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[7px] border-b-[7px] border-x-transparent border-b-white/95"
              />
            )}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "solutions"}
            onClick={() => setActiveTab("solutions")}
            className={`relative py-4 text-center font-heading text-xs font-semibold uppercase tracking-[0.18em] transition-colors sm:text-sm ${
              activeTab === "solutions"
                ? "bg-[#354E33] text-white"
                : "bg-[#F2F1EE] text-[#2D2D2D] hover:bg-[#E7E5DF]"
            }`}
          >
            Solutions
            {activeTab === "solutions" && (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[7px] border-b-[7px] border-x-transparent border-b-white/95"
              />
            )}
          </button>
        </div>

        {/* 3-Column Photo Cards with Dark Bottom Title Overlay Bar */}
        {activeTab === "products" ? (
          <>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group relative block h-56 overflow-hidden bg-[#F3F2EE] shadow-xs transition-shadow duration-300 hover:shadow-lg sm:h-60"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-x-0 bottom-0 bg-black/65 px-4 py-3 text-center transition-colors duration-200 group-hover:bg-[#354E33]/92">
                    <h3 className="font-heading text-sm font-bold uppercase tracking-[0.07em] text-white line-clamp-1 sm:text-[15px]">
                      {product.name}
                    </h3>
                  </div>
                </Link>
              ))}

              {/* 9th Tile: Full Catalog Card to Complete 3x3 Grid */}
              <Link
                href="/products"
                className="group relative block h-56 overflow-hidden bg-[#1D3520] shadow-xs transition-shadow duration-300 hover:shadow-lg sm:h-60"
              >
                <Image
                  src="/images/hero-irrigation.jpg"
                  alt="Full Irrigation Product Catalog"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-x-0 bottom-0 bg-black/70 px-4 py-3 text-center transition-colors duration-200 group-hover:bg-[#354E33]/95">
                  <h3 className="inline-flex items-center justify-center gap-2 font-heading text-sm font-bold uppercase tracking-[0.07em] text-white sm:text-[15px]">
                    <span>View All Products</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </h3>
                </div>
              </Link>
            </div>

            {/* Category Quick Filter Strip */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              {productCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/products?category=${cat.slug}`}
                  className="rounded border border-[#E5E3DC] bg-[#FAF9F5] px-3.5 py-1.5 text-xs font-semibold text-[#2D2D2D] transition-colors hover:border-[#354E33] hover:bg-[#354E33] hover:text-white"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution) => (
              <Link
                key={solution.slug}
                href={`/solutions#${solution.slug}`}
                className="group relative block h-56 overflow-hidden bg-[#F3F2EE] shadow-xs transition-shadow duration-300 hover:shadow-lg sm:h-60"
              >
                <Image
                  src={solution.heroImage}
                  alt={solution.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-x-0 bottom-0 bg-black/65 px-4 py-3 text-center transition-colors duration-200 group-hover:bg-[#1B75A6]/90">
                  <h3 className="font-heading text-sm font-bold uppercase tracking-[0.07em] text-white line-clamp-1 sm:text-[15px]">
                    {solution.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
