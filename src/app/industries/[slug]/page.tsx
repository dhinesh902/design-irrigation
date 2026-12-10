import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { getIndustryBySlug, industries } from "@/data/industries";
import { getSolutionBySlug } from "@/data/solutions";
import { getProductBySlug } from "@/data/products";
import { CtaBanner } from "@/components/home/CtaBanner";
import { siteConfig } from "@/config/site";

export async function generateStaticParams() {
  return industries.map((industry) => ({
    slug: industry.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) {
    return { title: "Industry Not Found" };
  }
  return {
    title: industry.name,
    description: industry.shortDescription,
    openGraph: {
      title: `${industry.name} | ${siteConfig.name}`,
      description: industry.shortDescription,
      images: [industry.heroImage],
    },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  const relatedSolutions = industry.recommendedSolutionSlugs
    .map((s) => getSolutionBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const relatedProducts = industry.recommendedProductSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <PageHero
        eyebrow="Industry Application"
        title={industry.name}
        description={industry.shortDescription}
        image={industry.heroImage}
        breadcrumbs={[
          { label: "Industries", href: "/industries" },
          { label: industry.name },
        ]}
      />

      {/* Overview */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="font-heading text-3xl font-bold text-[#14532D]">
              Sector Overview & Water Demands
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              {industry.overview}
            </p>
            <div className="mt-7">
              <Link
                href={`/contact?subject=${encodeURIComponent(
                  `Industry Consultation: ${industry.name}`
                )}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0F3F22] transition-colors"
              >
                Discuss Your {industry.homeLabel} Project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 w-full overflow-hidden rounded-2xl border border-[#E2EBE2] shadow-md">
              <Image
                src={industry.heroImage}
                alt={industry.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Challenges vs Design Irrigation Approach */}
      <section className="border-y border-[#E2EBE2] bg-[#F5F8F5] py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-[#E2EBE2] bg-white p-8 shadow-sm">
            <h3 className="font-heading text-xl font-bold text-[#14532D]">
              Common Sector Challenges
            </h3>
            <ul className="mt-5 space-y-4">
              {industry.challenges.map((challenge) => (
                <li
                  key={challenge}
                  className="flex items-start gap-3 text-sm text-[#4B5563]"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#168AAD]" />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E2EBE2] bg-white p-8 shadow-sm">
            <h3 className="font-heading text-xl font-bold text-[#14532D]">
              Design Irrigation Engineering Approach
            </h3>
            <ul className="mt-5 space-y-4">
              {industry.approach.map((step) => (
                <li
                  key={step}
                  className="flex items-start gap-3 text-sm text-[#1F2937]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#22A447]" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Recommended Solutions & Products */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Solutions */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#14532D]">
              Applicable Irrigation Solutions
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedSolutions.map((sol) => (
                <Link
                  key={sol.slug}
                  href={`/solutions#${sol.slug}`}
                  className="group rounded-xl border border-[#E2EBE2] bg-[#F5F8F5]/60 p-6 hover:border-[#22A447] hover:bg-white transition-all"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#168AAD]">
                    {sol.highlightTag}
                  </span>
                  <h3 className="mt-1.5 font-heading text-lg font-bold text-[#14532D] group-hover:text-[#22A447]">
                    {sol.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4B5563]">
                    {sol.shortDescription}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D]">
                    Explore Solution
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Recommended Products */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#14532D]">
              Recommended Hardware for {industry.homeLabel}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((prod) => (
                <Link
                  key={prod.id}
                  href={`/products/${prod.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#E2EBE2] bg-white shadow-sm hover:border-[#22A447]/60 hover:shadow-md transition-all"
                >
                  <div className="relative h-44 w-full overflow-hidden bg-[#F5F8F5]">
                    <Image
                      src={prod.image}
                      alt={prod.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#168AAD]">
                      {prod.categoryName}
                    </span>
                    <h3 className="mt-1 font-heading text-base font-bold text-[#14532D] group-hover:text-[#22A447]">
                      {prod.name}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#14532D]">
                      View Product
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
