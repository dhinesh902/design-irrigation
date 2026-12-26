"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  HelpCircle,
  RefreshCw,
  Tag,
  User,
} from "lucide-react";
import {
  apiService,
  resolveMediaUrl,
  type BlogDetailsItem,
  type BlogFaqItem,
} from "@/services/apiService";
import { CtaBanner } from "@/components/home/CtaBanner";

const FALLBACK_BLOG_IMAGE = "/images/resource-guide.jpg";

function isDynamicMedia(src: string): boolean {
  return (
    src.startsWith("/uploads/") ||
    src.startsWith("http://") ||
    src.startsWith("https://")
  );
}

function unwrapJson(value: unknown, maxDepth = 3): unknown {
  let current: unknown = value;
  for (let i = 0; i < maxDepth; i++) {
    if (typeof current !== "string") break;
    const trimmed = current.trim();
    if (!trimmed) return "";
    try {
      const parsed = JSON.parse(trimmed);
      if (parsed === current) break;
      current = parsed;
    } catch {
      break;
    }
  }
  return current;
}

function parseStringArray(raw: unknown): string[] {
  const unwrapped = unwrapJson(raw);
  if (Array.isArray(unwrapped)) {
    return unwrapped.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof unwrapped === "string" && unwrapped.trim()) {
    return unwrapped
      .split(/\r?\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function parseFaqs(raw: unknown): BlogFaqItem[] {
  const unwrapped = unwrapJson(raw);
  if (!Array.isArray(unwrapped)) return [];
  return unwrapped
    .filter((entry): entry is Record<string, unknown> =>
      Boolean(entry && typeof entry === "object")
    )
    .map((entry) => ({
      question: String(entry.question || "").trim(),
      answer: String(entry.answer || "").trim(),
    }))
    .filter((item) => Boolean(item.question && item.answer));
}

function formatDate(raw?: string): string {
  if (!raw) return "Engineering Journal";
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return "Engineering Journal";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function sanitizeBlogHtml(rawHtml: string): string {
  return rawHtml
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "");
}

export function BlogDetailsClient({ blogId }: { blogId: number }) {
  const [reloadTick, setReloadTick] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [fetchState, setFetchState] = useState<{
    blogId: number;
    tick: number;
    details: BlogDetailsItem | null;
    error: string | null;
  } | null>(null);

  useEffect(() => {
    let active = true;

    apiService
      .getBlogDetails(blogId)
      .then((details) => {
        if (!active) return;
        if (!details) {
          setFetchState({
            blogId,
            tick: reloadTick,
            details: null,
            error: "Blog article was not found.",
          });
        } else {
          document.title = `${details.title} | Design Irrigation`;
          setFetchState({ blogId, tick: reloadTick, details, error: null });
        }
      })
      .catch((error) => {
        if (!active) return;
        setFetchState({
          blogId,
          tick: reloadTick,
          details: null,
          error:
            error instanceof Error
              ? error.message
              : "Unable to load blog details.",
        });
      });

    return () => {
      active = false;
    };
  }, [blogId, reloadTick]);

  const isLoading =
    fetchState === null ||
    fetchState.blogId !== blogId ||
    fetchState.tick !== reloadTick;

  const blog =
    fetchState &&
    fetchState.blogId === blogId &&
    fetchState.tick === reloadTick
      ? fetchState.details
      : null;

  const error =
    fetchState &&
    fetchState.blogId === blogId &&
    fetchState.tick === reloadTick
      ? fetchState.error
      : null;

  const markImageFailed = (src: string) => {
    if (src === FALLBACK_BLOG_IMAGE) return;
    setFailedImages((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const resolveSafeImage = (rawPath?: string) => {
    const resolved = rawPath
      ? resolveMediaUrl(rawPath)
      : FALLBACK_BLOG_IMAGE;
    return failedImages[resolved] ? FALLBACK_BLOG_IMAGE : resolved;
  };

  if (isLoading) {
    return (
      <div className="bg-[#F2F7FA] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="h-[360px] animate-pulse rounded-2xl bg-[#26619C]/15" />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="h-80 animate-pulse rounded-2xl bg-white lg:col-span-8" />
            <div className="h-80 animate-pulse rounded-2xl bg-white lg:col-span-4" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="bg-[#F2F7FA] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl rounded-2xl border border-[#CBE3F2] bg-white p-8 text-center shadow-sm">
          <AlertCircle className="mx-auto h-10 w-10 text-[#0076B6]" />
          <h1 className="mt-4 font-heading text-2xl font-bold text-[#0F172A]">
            Unable to Load Blog Article
          </h1>
          <p className="mt-2 text-sm text-[#0F172A]/80">
            {error || "Please check that the article exists and try again."}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setReloadTick((t) => t + 1)}
              className="inline-flex items-center gap-2 rounded-full bg-[#0076B6] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#26619C]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Retry</span>
            </button>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-full border border-[#CBE3F2] bg-[#F2F7FA] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F172A] transition-colors hover:border-[#26619C]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Blog</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const tags = parseStringArray(blog.tags);
  const extraImages = parseStringArray(blog.images);
  const faqs = parseFaqs(blog.faqs);
  const safeHero = resolveSafeImage(blog.thumnailimage);
  const publishedLabel = formatDate(blog.publishedat || blog.createdat);
  const rawContent = (blog.content || "").trim();
  const hasHtmlTags = /<[a-z][\s\S]*>/i.test(rawContent);
  const sanitizedHtml = hasHtmlTags ? sanitizeBlogHtml(rawContent) : "";

  return (
    <div className="bg-[#F2F7FA] text-[#0F172A]">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#CBE3F2] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#0F172A]"
          >
            <Link href="/" className="transition-colors hover:text-[#0076B6]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href="/blog"
              className="transition-colors hover:text-[#0076B6]"
            >
              Blog
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#0F172A] line-clamp-1">
              {blog.title}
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
                {tags[0] && (
                  <span className="rounded-full bg-[#0076B6] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#CBE3F2]">
                    {tags[0]}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 text-white/85">
                  <BookOpen className="h-3.5 w-3.5 text-[#CBE3F2]" />
                  {publishedLabel}
                </span>
                {blog.authorname && (
                  <span className="inline-flex items-center gap-1.5 text-white/85">
                    <User className="h-3.5 w-3.5 text-[#CBE3F2]" />
                    {blog.authorname}
                  </span>
                )}
              </div>

              <h1 className="mt-5 font-heading text-3xl font-extrabold leading-[1.14] tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                {blog.title}
              </h1>

              {blog.shortdescription && (
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                  {blog.shortdescription}
                </p>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0076B6] shadow-xl sm:h-72">
                <Image
                  src={safeHero}
                  alt={blog.title}
                  fill
                  preload
                  unoptimized={isDynamicMedia(safeHero)}
                  onError={() =>
                    markImageFailed(resolveMediaUrl(blog.thumnailimage))
                  }
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Article Body + Sidebar */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <article className="space-y-8 rounded-2xl border border-[#CBE3F2] bg-white p-7 shadow-xs sm:p-10 lg:col-span-8">
            {blog.description && (
              <div className="rounded-xl border-l-4 border-[#0076B6] bg-[#F2F7FA] p-5">
                <p className="text-sm font-medium leading-relaxed text-[#0F172A] sm:text-base">
                  {blog.description}
                </p>
              </div>
            )}

            {rawContent &&
              (hasHtmlTags ? (
                <div
                  className="space-y-4 text-sm leading-relaxed text-[#0F172A] sm:text-base [&_h2]:mt-6 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-bold [&_h3]:mt-4 [&_h3]:font-heading [&_h3]:text-lg [&_h3]:font-bold [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5"
                  dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
                />
              ) : (
                <div className="space-y-4 whitespace-pre-line text-sm leading-relaxed text-[#0F172A] sm:text-base">
                  {rawContent}
                </div>
              ))}

            {/* Additional Article Images */}
            {extraImages.length > 0 && (
              <div className="border-t border-[#CBE3F2] pt-8">
                <h2 className="font-heading text-lg font-bold text-[#0F172A]">
                  Project &amp; Field Visuals
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {extraImages.map((imgPath, idx) => {
                    const safeImg = resolveSafeImage(imgPath);
                    return (
                      <div
                        key={`${imgPath}-${idx}`}
                        className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#CBE3F2] bg-[#F2F7FA]"
                      >
                        <Image
                          src={safeImg}
                          alt={`${blog.title} visual ${idx + 1}`}
                          fill
                          unoptimized={isDynamicMedia(safeImg)}
                          onError={() =>
                            markImageFailed(resolveMediaUrl(imgPath))
                          }
                          sizes="(max-width: 640px) 100vw, 400px"
                          className="object-cover"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* FAQs Section */}
            {faqs.length > 0 && (
              <div className="border-t border-[#CBE3F2] pt-8">
                <div className="flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-[#0076B6]" />
                  <h2 className="font-heading text-xl font-bold text-[#0F172A]">
                    Frequently Asked Questions
                  </h2>
                </div>
                <div className="mt-5 space-y-4">
                  {faqs.map((faq, idx) => (
                    <div
                      key={`${faq.question}-${idx}`}
                      className="rounded-xl border border-[#CBE3F2] bg-[#F2F7FA] p-5"
                    >
                      <h3 className="font-heading text-sm font-bold text-[#0F172A] sm:text-base">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#0F172A]/80">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Right Meta & Consultation Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-[#CBE3F2] border-t-4 border-t-[#0076B6] bg-white p-6 shadow-xs">
              <h2 className="font-heading text-base font-extrabold uppercase tracking-wider text-[#0F172A]">
                Article Details
              </h2>

              <dl className="mt-4 space-y-3 border-b border-[#CBE3F2] pb-5 text-sm">
                {blog.authorname && (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]/60">
                      Author
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#0F172A]">
                      {blog.authorname}
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]/60">
                    Published
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[#0F172A]">
                    {publishedLabel}
                  </dd>
                </div>
              </dl>

              {tags.length > 0 && (
                <div className="mt-5">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F172A]/70">
                    <Tag className="h-3.5 w-3.5 text-[#0076B6]" />
                    <span>Tags</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#CBE3F2] bg-[#F2F7FA] px-3 py-1 text-xs font-semibold text-[#0076B6]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-2.5 border-t border-[#CBE3F2] pt-5">
                <Link
                  href="/solutions"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0076B6] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#26619C]"
                >
                  <span>Explore Solutions</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/contact?subject=${encodeURIComponent(
                    `Article Enquiry: ${blog.title}`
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

      <CtaBanner />
    </div>
  );
}
