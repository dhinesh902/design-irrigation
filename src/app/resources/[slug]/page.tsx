import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getResourceBySlug, resources } from "@/data/resources";
import { DownloadResourceSummaryButton } from "@/components/resources/DownloadResourceSummaryButton";
import { CtaBanner } from "@/components/home/CtaBanner";
import { siteConfig } from "@/config/site";

export async function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);
  if (!resource) return { title: "Resource Not Found" };
  return {
    title: resource.title,
    description: resource.summary,
    openGraph: {
      title: `${resource.title} | ${siteConfig.name}`,
      description: resource.summary,
      images: [resource.image],
    },
  };
}

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);

  if (!resource) {
    notFound();
  }

  return (
    <>
      <article className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#168AAD] hover:text-[#14532D]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Resource Center
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#168AAD]">
            <span className="rounded-full bg-[#F5F8F5] px-3 py-1 border border-[#E2EBE2]">
              {resource.category}
            </span>
            <span className="text-[#4B5563] font-normal normal-case">
              {resource.readTime}
            </span>
          </div>

          <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#14532D] sm:text-4xl">
            {resource.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#4B5563]">
            {resource.summary}
          </p>

          {resource.downloadableSummary && (
            <div className="mt-6">
              <DownloadResourceSummaryButton resource={resource} />
            </div>
          )}

          <div className="relative mt-8 h-72 sm:h-[400px] w-full overflow-hidden rounded-2xl border border-[#E2EBE2] bg-[#F5F8F5]">
            <Image
              src={resource.image}
              alt={resource.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="mt-10 space-y-8">
            {resource.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-heading text-2xl font-bold text-[#14532D]">
                  {section.heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#1F2937]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E2EBE2] bg-[#F5F8F5] p-6">
            <div>
              <h3 className="font-heading text-base font-bold text-[#14532D]">
                Have questions about applying this to your site?
              </h3>
              <p className="mt-1 text-sm text-[#4B5563]">
                Our engineering team can help specify compatible components.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F3F22]"
            >
              Contact Engineering
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>

      <CtaBanner />
    </>
  );
}
