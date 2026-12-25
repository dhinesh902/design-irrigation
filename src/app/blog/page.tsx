import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { blogPosts } from "@/data/blogs";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "Blog & Engineering Insights",
  description:
    "Technical irrigation guides, water conservation insights, drip network engineering notes, and smart automation tips from Design Irrigation.",
};

export default function BlogPage() {
  const featuredPost = blogPosts[0];
  const remainingPosts = blogPosts.slice(1);

  return (
    <div className="bg-[#E8F5F1] text-[#123C46]">
      {/* Top 50/50 Emerald Forest & Editorial Photo Split Hero */}
      <section className="border-b border-[#8BCBC1] bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col justify-center bg-[#123C46] px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="mx-auto w-full max-w-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8BCBC1]">
                Engineering Journal
              </p>
              <h1 className="mt-4 font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.3rem]">
                Irrigation Insights &amp; Field Guides
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
                Practical hydraulic guidance, smart automation playbooks, and
                sustainable water management insights from Design Irrigation
                engineers.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-white">
                <span className="rounded-full bg-[#176B70] px-3.5 py-1.5">
                  {blogPosts.length} Technical Articles
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[#8BCBC1]">
                  Drip • Turf • Automation
                </span>
              </div>
            </div>
          </div>

          <div className="relative min-h-[260px] sm:min-h-[340px] lg:min-h-[400px]">
            <Image
              src="/images/resource-guide.jpg"
              alt="Design Irrigation engineering articles and water management guides"
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Featured Highlight Article */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#123C46]">
            <span className="h-[2px] w-7 bg-[#269A91]" />
            <span>Featured Guide</span>
          </div>

          <Link
            href={`/blog/${featuredPost.slug}`}
            className="group mt-6 grid grid-cols-1 overflow-hidden rounded-2xl border border-[#8BCBC1] bg-white shadow-[0_14px_38px_rgba(18,60,70,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#176B70] hover:shadow-[0_22px_48px_rgba(18,60,70,0.12)] lg:grid-cols-12"
          >
            <div className="relative min-h-[260px] bg-[#8BCBC1] lg:col-span-6 lg:min-h-[360px]">
              <Image
                src={featuredPost.image}
                alt={featuredPost.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-[#123C46]/90 px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#8BCBC1] backdrop-blur-xs">
                {featuredPost.category}
              </span>
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#3E626A]">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-[#176B70]" />
                    {featuredPost.publishedLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#269A91]" />
                    {featuredPost.readTime}
                  </span>
                </div>

                <h2 className="mt-4 font-heading text-2xl font-extrabold leading-snug text-[#123C46] transition-colors group-hover:text-[#176B70] sm:text-3xl">
                  {featuredPost.title}
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-[#3E626A] sm:text-base">
                  {featuredPost.excerpt}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#8BCBC1] pt-4 text-xs text-[#123C46]">
                  {featuredPost.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#269A91]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <span className="inline-flex items-center gap-2 rounded-md bg-[#176B70] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition-colors group-hover:bg-[#123C46]">
                  <span>Read Full Article</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Remaining Blog Articles Grid */}
      <section className="border-t border-[#8BCBC1] bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
            <div>
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#123C46]">
                <span className="h-[2px] w-7 bg-[#269A91]" />
                <span>Latest Guides</span>
              </div>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#123C46] sm:text-3xl">
                More Engineering Notes
              </h2>
            </div>

            <Link
              href="/contact?subject=Technical%20Consultation"
              className="inline-flex items-center gap-2 rounded-md border border-[#8BCBC1] bg-[#E8F5F1] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#123C46] transition-colors hover:border-[#269A91] hover:bg-[#176B70] hover:text-white"
            >
              <span>Ask an Engineer</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {remainingPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#8BCBC1] border-t-[3px] border-t-[#269A91] bg-[#E8F5F1] shadow-[0_8px_24px_rgba(18,60,70,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#176B70] hover:bg-white hover:shadow-[0_18px_36px_rgba(18,60,70,0.1)]"
              >
                <div className="relative h-52 w-full overflow-hidden bg-[#8BCBC1]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#123C46]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#8BCBC1]">
                    {post.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#3E626A]">
                      <span>{post.publishedLabel}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3 text-[#269A91]" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-[#123C46] transition-colors group-hover:text-[#176B70]">
                      {post.title}
                    </h3>

                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#3E626A]">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-1.5 border-t border-[#8BCBC1] pt-4 text-xs font-bold uppercase tracking-wider text-[#176B70] transition-colors group-hover:text-[#123C46]">
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
