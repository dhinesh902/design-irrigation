"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Search,
  HelpCircle,
  Phone,
  ArrowRight,
  CheckCircle2,
  X,
} from "lucide-react";

interface FaqEntry {
  id: number;
  question: string;
  answer: string;
}

const faqEntries: FaqEntry[] = [
  {
    id: 1,
    question: "Does having a sprinkler system really save me time?",
    answer:
      "Yes. You won't have to spend another minute of your valuable leisure time watering the lawn manually. Your new automatic system will handle all the watering for you—even when you are away from home.",
  },
  {
    id: 2,
    question:
      "Will an automatic sprinkler system water as well as I do when I water by hand?",
    answer:
      "An automatic sprinkler system does an even more efficient job because it is engineered around your landscape's diverse watering needs, using specific products designed to water grass, trees, shrubs, or garden plants accurately.",
  },
  {
    id: 3,
    question:
      "Will an automatic sprinkler system use more water than I am currently using?",
    answer:
      "No. In fact, an automatic sprinkler system can actually save you water. A well-designed, efficient irrigation system applies the exact amount of water needed by your landscape—eliminating waste from forgotten hoses. Plus, with a rain shut-off sensor, your system detects rainfall and turns itself off automatically when water is not needed.",
  },
  {
    id: 4,
    question:
      "We generally get significant rainfall during the year. Do we really need a sprinkler system?",
    answer:
      "If it rained at your property every three days with the exact same volume each time, you probably would not need a sprinkler system. Nature doesn't work on a fixed schedule, and the reliable way to maintain a healthy, lush yard is ensuring your lawn and plants receive regularly timed, evenly measured moisture. During dry spells when there is little or no rain, plants can suffer stress and damage after just a few days without water.",
  },
  {
    id: 5,
    question: "What are the components of an automatic sprinkler system?",
    answer:
      "A typical system is comprised of a controller (which functions as the brains of the system), valves (which open and close to release and stop the flow of water to underground pipes), and sprinklers (which distribute water to specific zones). The system can be customized further with rain shut-off devices, soil moisture sensors, and drip irrigation zones. Pairing matched components designed to work together ensures peak reliability—and Design Irrigation supplies complete component lines along with installation expertise.",
  },
  {
    id: 6,
    question:
      "I have decided to hire a contractor to install the system. How do I choose the right one?",
    answer:
      "Before a contractor presents a bid, they should thoroughly evaluate your property: meeting face-to-face, surveying and sketching the site, locating the water source, measuring water pressure, and understanding your goals. Experience counts—ask for recent client references and avoid choosing solely on the lowest price, as corner-cutting can omit backflow preventers or compromise installation quality. Always select based on design planning, workmanship, and proven installation capability.",
  },
  {
    id: 7,
    question: "How much will a good sprinkler system cost?",
    answer:
      "The price of a system depends on factors such as property size, type of landscaping, number of zones, products selected, and special site designs. Whether you work with our turnkey installation team or purchase materials via counter sale for self-installation, Design Irrigation backs its products and engineering guidance for dependable long-term results.",
  },
  {
    id: 8,
    question: "Will I have difficulty operating my sprinkler system?",
    answer:
      "Not at all. Modern irrigation timers and smart controllers are built to handle customized watering zones while remaining simple to program and adjust. Smart weather-adaptive controllers can even adjust schedules automatically based on changing weather, temperature, and rainfall—so you can sit back and relax.",
  },
];

export function FaqAccordionClient() {
  const [openId, setOpenId] = useState<number | null>(1);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return faqEntries;
    return faqEntries.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Intro Callout Card */}
      <div className="mb-8 rounded-2xl border border-[#CBE3F2] bg-white p-6 shadow-[0_10px_30px_rgba(38,97,156,0.06)] sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0076B6]">
              <HelpCircle className="h-4 w-4 text-[#CBE3F2]" />
              The Advantages of Owning an Automatic Sprinkler System
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#0F172A]">
              If you are considering installing an automatic sprinkler system on
              your own or hiring a professional team to execute the work, these
              answers help you plan the most convenient and water-efficient way
              to care for your lawn and landscape.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full shrink-0 lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F172A]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions..."
              aria-label="Search FAQs"
              className="h-11 w-full rounded-xl border border-[#CBE3F2] bg-[#F2F7FA] pl-10 pr-9 text-sm text-[#0F172A] placeholder:text-gray-400 focus:border-[#0076B6] focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear FAQ search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0F172A]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Accordion Q&A List */}
      {filteredFaqs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#CBE3F2] bg-white p-12 text-center">
          <p className="font-heading text-lg font-bold text-[#0F172A]">
            No matching questions found
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="mt-4 rounded-full bg-[#26619C] px-5 py-2 text-xs font-semibold text-white"
          >
            Show All Questions
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                  isOpen
                    ? "border-[#0076B6] shadow-[0_12px_32px_rgba(38,97,156,0.08)]"
                    : "border-[#CBE3F2] hover:border-[#0076B6]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-heading text-xs font-bold transition-colors ${
                        isOpen
                          ? "bg-[#26619C] text-[#CBE3F2]"
                          : "bg-[#F2F7FA] text-[#0F172A]"
                      }`}
                    >
                      Q{faq.id}
                    </span>
                    <span className="font-heading text-base font-bold text-[#0F172A] sm:text-lg">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#0F172A] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#0076B6]" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-[#CBE3F2] bg-[#F2F7FA] px-6 py-5 pl-[4.5rem]">
                    <p className="text-sm leading-relaxed text-[#0F172A] sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Conclusion & Expert Support Strip */}
      <div className="mt-10 rounded-3xl bg-[#26619C] p-7 text-white shadow-lg sm:p-9">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#CBE3F2]">
              <CheckCircle2 className="h-4 w-4" />
              Ready to Get Started?
            </div>
            <h2 className="mt-2 font-heading text-2xl font-extrabold">
              Have More Questions About Your Irrigation System?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/85">
              Like most property owners, you may have additional questions
              before finalizing your automatic sprinkler or drip irrigation
              system. Speak directly with our technical team or call{" "}
              <a href="tel:+919688766107" className="font-bold underline">
                +91 96887 66107
              </a>{" "}
              /{" "}
              <a href="tel:+918870574907" className="font-bold underline">
                +91 88705 74907
              </a>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#0076B6] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-md hover:bg-[#26619C] transition-colors"
            >
              <span>Ask Our Team</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:+919688766107"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-[#0F172A] transition-colors"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
