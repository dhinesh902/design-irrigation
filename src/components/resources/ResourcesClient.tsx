"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  ChevronDown,
  BookOpen,
  FileDown,
} from "lucide-react";
import {
  resourceCategories,
  resources,
  faqs,
  type ResourceCategory,
} from "@/data/resources";

export function ResourcesClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | ResourceCategory
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const filteredResources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return resources.filter((item) => {
      const matchesCat =
        selectedCategory === "all" || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 space-y-20">
      {/* Search & Filter Controls */}
      <div>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                selectedCategory === "all"
                  ? "bg-[#14532D] text-white"
                  : "border border-[#D4E2D6] bg-[#F5F8F5] text-[#14532D] hover:bg-white"
              }`}
            >
              All Resources
            </button>
            {resourceCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  selectedCategory === cat
                    ? "bg-[#14532D] text-white"
                    : "border border-[#D4E2D6] bg-[#F5F8F5] text-[#14532D] hover:bg-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5563]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides, catalogues, news..."
              aria-label="Search resources"
              className="w-full rounded-lg border border-[#D4E2D6] bg-white py-2.5 pl-10 pr-4 text-sm text-[#1F2937] placeholder:text-gray-400 focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#22A447]/20"
            />
          </div>
        </div>

        {/* Resource Cards Grid */}
        {filteredResources.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-[#D4E2D6] bg-[#F5F8F5]/50 p-12 text-center">
            <h3 className="font-heading text-lg font-bold text-[#14532D]">
              No matching resources found
            </h3>
            <p className="mt-2 text-sm text-[#4B5563]">
              Clear your search keywords or switch to All Resources.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="mt-4 rounded-lg bg-[#14532D] px-5 py-2 text-sm font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredResources.map((item) => (
              <Link
                key={item.slug}
                href={`/resources/${item.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E2EBE2] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#22A447]/60 hover:shadow-md"
              >
                <div className="relative h-48 w-full overflow-hidden bg-[#F5F8F5]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#168AAD]">
                      <span>{item.category}</span>
                      <span className="text-[#4B5563] font-normal normal-case">
                        {item.readTime}
                      </span>
                    </div>
                    <h2 className="mt-2 font-heading text-lg font-bold text-[#14532D] group-hover:text-[#22A447] transition-colors">
                      {item.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#F0F5F0] pt-4 text-xs font-semibold text-[#14532D]">
                    <span className="inline-flex items-center gap-1.5">
                      {item.downloadableSummary ? (
                        <FileDown className="h-3.5 w-3.5 text-[#168AAD]" />
                      ) : (
                        <BookOpen className="h-3.5 w-3.5 text-[#22A447]" />
                      )}
                      {item.downloadableSummary
                        ? "View & Download Summary"
                        : "Read Guide"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* FAQs Section */}
      <section className="rounded-2xl border border-[#E2EBE2] bg-[#F5F8F5] p-8 sm:p-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#168AAD]">
            Frequently Asked Questions
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-[#14532D] sm:text-3xl">
            Common Technical & System Questions
          </h2>
        </div>

        <div className="mt-8 space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-xl border border-[#E2EBE2] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#168AAD]">
                      {faq.category}
                    </span>
                    <span className="mt-0.5 block font-heading text-base font-bold text-[#14532D]">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#14532D] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#F0F5F0] px-6 py-4 text-sm leading-relaxed text-[#4B5563]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
