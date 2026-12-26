"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Layers,
  MapPin,
  MessageCircle,
  MessageSquare,
  RefreshCw,
} from "lucide-react";
import {
  apiService,
  resolveMediaUrl,
  type CompletedProjectDetails,
  type CompletedProjectGallerySite,
} from "@/services/apiService";
import { CtaBanner } from "@/components/home/CtaBanner";
import { getWhatsAppHref } from "@/config/site";

const FALLBACK_PROJECT_IMAGE = "/images/solutions/landscape.jpg";
const FALLBACK_PRODUCT_IMAGE = "/images/products/sprinklers.jpg";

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

function parseFeatures(raw: unknown): string[] {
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

function parseGalleries(raw: unknown): CompletedProjectGallerySite[] {
  const unwrapped = unwrapJson(raw);
  if (!Array.isArray(unwrapped)) return [];
  return unwrapped
    .filter((entry): entry is Record<string, unknown> =>
      Boolean(entry && typeof entry === "object")
    )
    .map((entry) => ({
      siteimage: String(entry.siteimage || "").trim(),
      sitename: String(entry.sitename || "Site View").trim(),
    }))
    .filter((item) => Boolean(item.siteimage));
}

export function ProjectDetailsClient({ projectId }: { projectId: number }) {
  const [reloadTick, setReloadTick] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [fetchState, setFetchState] = useState<{
    projectId: number;
    tick: number;
    details: CompletedProjectDetails | null;
    error: string | null;
  } | null>(null);

  useEffect(() => {
    let active = true;

    apiService
      .getCompletedProjectDetails(projectId)
      .then((details) => {
        if (!active) return;
        if (!details) {
          setFetchState({
            projectId,
            tick: reloadTick,
            details: null,
            error: "Project details were not found.",
          });
        } else {
          document.title = `${details.projectname} | Design Irrigation`;
          setFetchState({
            projectId,
            tick: reloadTick,
            details,
            error: null,
          });
        }
      })
      .catch((error) => {
        if (!active) return;
        setFetchState({
          projectId,
          tick: reloadTick,
          details: null,
          error:
            error instanceof Error
              ? error.message
              : "Unable to load project details.",
        });
      });

    return () => {
      active = false;
    };
  }, [projectId, reloadTick]);

  const isLoading =
    fetchState === null ||
    fetchState.projectId !== projectId ||
    fetchState.tick !== reloadTick;

  const project =
    fetchState &&
    fetchState.projectId === projectId &&
    fetchState.tick === reloadTick
      ? fetchState.details
      : null;

  const error =
    fetchState &&
    fetchState.projectId === projectId &&
    fetchState.tick === reloadTick
      ? fetchState.error
      : null;

  const markImageFailed = (src: string) => {
    if (
      src === FALLBACK_PROJECT_IMAGE ||
      src === FALLBACK_PRODUCT_IMAGE
    ) {
      return;
    }
    setFailedImages((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const resolveSafe = (rawPath: string | undefined, fallback: string) => {
    const resolved = rawPath ? resolveMediaUrl(rawPath) : fallback;
    return failedImages[resolved] ? fallback : resolved;
  };

  if (isLoading) {
    return (
      <div className="bg-[#F2F7FA] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="h-[420px] animate-pulse rounded-xl bg-[#26619C]/15" />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="h-44 animate-pulse rounded-xl bg-white" />
            <div className="h-44 animate-pulse rounded-xl bg-white" />
            <div className="h-44 animate-pulse rounded-xl bg-white" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="bg-[#F2F7FA] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl rounded-2xl border border-[#CBE3F2] bg-white p-8 text-center shadow-sm">
          <AlertCircle className="mx-auto h-10 w-10 text-[#0076B6]" />
          <h1 className="mt-4 font-heading text-2xl font-bold text-[#0F172A]">
            Unable to Load Project Details
          </h1>
          <p className="mt-2 text-sm text-[#0F172A]/80">
            {error || "Please check that the project exists and try again."}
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
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-[#CBE3F2] bg-[#F2F7FA] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F172A] transition-colors hover:border-[#26619C]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Projects</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const features = parseFeatures(project.features);
  const galleries = parseGalleries(project.galleries);
  const installedProducts = Array.isArray(project.installedproducts)
    ? project.installedproducts
    : [];

  const rawHero = project.thumbnailimage
    ? resolveMediaUrl(project.thumbnailimage)
    : FALLBACK_PROJECT_IMAGE;
  const heroImage = failedImages[rawHero] ? FALLBACK_PROJECT_IMAGE : rawHero;

  const whatsappHref = getWhatsAppHref(
    `Hello Design Irrigation team, I saw the ${project.projectname} (${project.location}) project and would like details for a similar installation.`
  );

  return (
    <div className="bg-white text-[#0F172A]">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#CBE3F2] bg-[#F2F7FA]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#0F172A]"
          >
            <Link href="/" className="transition-colors hover:text-[#0076B6]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href="/projects"
              className="transition-colors hover:text-[#0076B6]"
            >
              Our Projects
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#0F172A]">
              {project.projectname}
            </span>
          </nav>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0076B6] transition-colors hover:text-[#0F172A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Projects</span>
          </Link>
        </div>
      </div>

      {/* Top 50/50 Split Hero */}
      <section className="border-b border-[#CBE3F2] bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col justify-center bg-[#26619C] px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="mx-auto w-full max-w-xl">
              <span className="inline-block rounded-full bg-[#0076B6] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#CBE3F2]">
                Completed Project
              </span>

              <h1 className="mt-5 font-heading text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
                {project.projectname}
              </h1>

              <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#CBE3F2]">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{project.location}</span>
              </p>

              {(project.shortdescription || project.description) && (
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
                  {project.shortdescription || project.description}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={`/contact?subject=${encodeURIComponent(
                    `Similar Project Enquiry: ${project.projectname}`
                  )}`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#0076B6] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-white hover:text-[#0F172A]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Enquire Similar Project</span>
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#0F172A]"
                >
                  <MessageCircle className="h-4 w-4 text-[#CBE3F2]" />
                  <span>WhatsApp Team</span>
                </a>
              </div>
            </div>
          </div>

          <div className="relative min-h-[280px] bg-[#F2F7FA] sm:min-h-[360px] lg:min-h-[430px]">
            <Image
              src={heroImage}
              alt={`${project.projectname} in ${project.location}`}
              fill
              preload
              unoptimized={isDynamicMedia(heroImage)}
              onError={() => markImageFailed(rawHero)}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Site Galleries Showcase */}
      {galleries.length > 0 && (
        <section className="bg-white py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F172A]">
              <span className="h-[2px] w-7 bg-[#0076B6]" />
              <span>Installation Showcase</span>
            </div>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
              Project Gallery &amp; Site Views
            </h2>

            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {galleries.map((site, idx) => {
                const rawSite = resolveMediaUrl(site.siteimage);
                const safeSite = resolveSafe(
                  site.siteimage,
                  FALLBACK_PROJECT_IMAGE
                );
                return (
                  <div
                    key={`${site.siteimage}-${idx}`}
                    className="group relative h-64 overflow-hidden rounded-2xl border border-[#CBE3F2] bg-[#F2F7FA] shadow-xs sm:h-72"
                  >
                    <Image
                      src={safeSite}
                      alt={site.sitename || `${project.projectname} site view`}
                      fill
                      unoptimized={isDynamicMedia(safeSite)}
                      onError={() => markImageFailed(rawSite)}
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-4 py-3 text-xs font-semibold text-white">
                      {site.sitename}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Overview, Scope & Features */}
      <section className="border-y border-[#CBE3F2] bg-[#F2F7FA] py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-6">
            <div>
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F172A]">
                <span className="h-[2px] w-7 bg-[#0076B6]" />
                <span>Turnkey Execution</span>
              </div>
              <h2 className="mt-2 font-heading text-2xl font-bold text-[#0F172A]">
                Project Overview &amp; Scope
              </h2>
            </div>

            {project.description && (
              <div className="rounded-2xl border border-[#CBE3F2] bg-white p-6 shadow-2xs">
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#0076B6]">
                  Description
                </h3>
                <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-[#0F172A]">
                  {project.description}
                </p>
              </div>
            )}

            {project.projectscope && (
              <div className="rounded-2xl border border-[#CBE3F2] bg-white p-6 shadow-2xs">
                <h3 className="inline-flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-[#0076B6]">
                  <Layers className="h-4 w-4" />
                  <span>Project Scope</span>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#0F172A]">
                  {project.projectscope}
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F172A]">
              <span className="h-[2px] w-7 bg-[#0076B6]" />
              <span>System Highlights</span>
            </div>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#0F172A]">
              Key Engineering Features
            </h2>

            {features.length > 0 ? (
              <div className="mt-6 space-y-3.5">
                {features.map((feat, idx) => (
                  <div
                    key={`${feat}-${idx}`}
                    className="flex items-center gap-4 rounded-xl border border-[#CBE3F2] bg-white p-4 shadow-2xs"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#26619C] font-heading text-xs font-bold text-white">
                      0{idx + 1}
                    </span>
                    <p className="flex-1 text-sm font-medium text-[#0F172A]">
                      {feat}
                    </p>
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0076B6]" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6 overflow-hidden rounded-2xl border border-[#CBE3F2] bg-white shadow-xs">
                <div className="flex items-center justify-between bg-[#26619C] px-5 py-3.5 text-white">
                  <span className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-wider text-[#CBE3F2]">
                    <Cpu className="h-4 w-4" />
                    <span>Project Summary</span>
                  </span>
                </div>
                <dl className="divide-y divide-[#CBE3F2]">
                  <div className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-3 sm:gap-4">
                    <dt className="text-sm font-semibold text-[#0F172A]">
                      Project
                    </dt>
                    <dd className="text-sm text-[#0F172A] sm:col-span-2">
                      {project.projectname}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-3 sm:gap-4">
                    <dt className="text-sm font-semibold text-[#0F172A]">
                      Location
                    </dt>
                    <dd className="text-sm text-[#0F172A] sm:col-span-2">
                      {project.location}
                    </dd>
                  </div>
                </dl>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Installed Products Section */}
      {installedProducts.length > 0 && (
        <section className="bg-white py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F172A]">
              <span className="h-[2px] w-7 bg-[#0076B6]" />
              <span>Hardware Used</span>
            </div>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
              Installed Products
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {installedProducts.map((prod) => {
                const rawProd = resolveMediaUrl(prod.thumnailimage);
                const safeProd = resolveSafe(
                  prod.thumnailimage,
                  FALLBACK_PRODUCT_IMAGE
                );

                return (
                  <Link
                    key={prod.id}
                    href={`/products/${prod.id}`}
                    className="group flex flex-col border border-[#CBE3F2] bg-white p-3.5 transition-all duration-200 hover:-translate-y-1 hover:border-[#0076B6] hover:shadow-[0_12px_28px_rgba(38,97,156,0.12)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2F7FA]">
                      <Image
                        src={safeProd}
                        alt={prod.productname}
                        fill
                        unoptimized={isDynamicMedia(safeProd)}
                        onError={() => markImageFailed(rawProd)}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="mt-3.5 flex flex-1 flex-col justify-between">
                      <h3 className="font-heading text-sm font-bold leading-snug text-[#0F172A] line-clamp-2 transition-colors group-hover:text-[#0076B6]">
                        {prod.productname}
                      </h3>

                      <div className="mt-2">
                        {prod.shortdescription && (
                          <p className="line-clamp-2 text-xs text-[#0F172A]/75">
                            {prod.shortdescription}
                          </p>
                        )}
                        <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0076B6]">
                          <span>View Product</span>
                          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </div>
  );
}
