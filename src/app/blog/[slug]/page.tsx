import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
} from "lucide-react";
import { blogPosts, getBlogPostBySlug } from "@/data/blogs";
import { BlogDetailsClient } from "@/components/blog/BlogDetailsClient";
import { CtaBanner } from "@/components/home/CtaBanner";
import { siteConfig } from "@/config/site";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return {
      title: "Article Details",
      description:
        "Technical irrigation guides, water conservation insights, and smart automation insights from Design Irrigation.",
    };
  }
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | ${siteConfig.name}`,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function BlogDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ id?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;

  const queryId = sp.id ? Number(sp.id) : NaN;
  const slugNumericId = /^\d+$/.test(slug) ? Number(slug) : NaN;
  const apiBlogId =
    Number.isFinite(queryId) && queryId > 0
      ? queryId
      : Number.isFinite(slugNumericId) && slugNumericId > 0
      ? slugNumericId
      : null;

  if (apiBlogId !== null) {
    return <BlogDetailsClient key={apiBlogId} blogId={apiBlogId} />;
  }

  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  return (
    <div className="bg-[#F2F7FA] text-[#0F172A]">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#CBE3F2] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#0F172A]"
          >
            <Link href="/" className="transition-colors hover:text-[#0F172A]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/blog" className="transition-colors hover:text-[#0F172A]">
              Blog
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#0F172A] line-clamp-1">
              {post.title}
            </span>
          </nav>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0076B6] transition-colors hover:text-[#0F172A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Articles</span>
          </Link>
        </div>
      </div>

      {/* Article Split Hero Header */}
      <section className="border-b border-[#CBE3F2] bg-[#26619C] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                <span className="rounded-full bg-[#0076B6] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#CBE3F2]">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-white/80">
                  <BookOpen className="h-3.5 w-3.5 text-[#CBE3F2]" />
                  {post.publishedLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 text-white/80">
                  <Clock className="h-3.5 w-3.5 text-[#CBE3F2]" />
                  {post.readTime}
                </span>
              </div>

              <h1 className="mt-5 font-heading text-3xl font-extrabold leading-[1.14] tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                {post.title}
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                {post.excerpt}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0076B6] shadow-xl sm:h-72">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Article Body + Takeaways Sidebar */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <article className="space-y-8 rounded-2xl border border-[#CBE3F2] bg-white p-7 shadow-xs sm:p-10 lg:col-span-8">
            {post.sections.map((section, idx) => (
              <div
                key={section.heading}
                className={idx > 0 ? "border-t border-[#CBE3F2] pt-7" : ""}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#26619C] font-heading text-xs font-bold text-[#CBE3F2]">
                    0{idx + 1}
                  </span>
                  <h2 className="font-heading text-xl font-bold text-[#0F172A] sm:text-2xl">
                    {section.heading}
                  </h2>
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-[#0F172A] sm:text-base">
                  {section.body}
                </p>
              </div>
            ))}
          </article>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-[#CBE3F2] border-t-4 border-t-[#0076B6] bg-white p-6 shadow-xs">
              <h2 className="font-heading text-base font-extrabold uppercase tracking-wider text-[#0F172A]">
                Key Takeaways
              </h2>
              <ul className="mt-4 space-y-3">
                {post.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-snug text-[#0F172A]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0076B6]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-2.5 border-t border-[#CBE3F2] pt-5">
                <Link
                  href={post.relatedSolutionHref}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0076B6] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#26619C]"
                >
                  <span>Explore Related Solution</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/contact?subject=${encodeURIComponent(
                    `Article Enquiry: ${post.title}`
                  )}`}
                  className="inline-flex items-center justify-center rounded-md border border-[#CBE3F2] bg-[#F2F7FA] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F172A] transition-colors hover:border-[#0076B6] hover:bg-[#26619C] hover:text-white"
                >
                  Talk to an Engineer
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Articles */}
      <section className="border-t border-[#CBE3F2] bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[#0F172A]">
            Continue Reading
          </h2>
          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedPosts.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-[#CBE3F2] bg-[#F2F7FA] p-5 transition-all hover:-translate-y-0.5 hover:border-[#0076B6] hover:bg-white hover:shadow-md"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0076B6]">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-heading text-base font-bold text-[#0F172A] group-hover:text-[#0076B6]">
                    {item.title}
                  </h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0F172A]">
                  <span>Read More</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
