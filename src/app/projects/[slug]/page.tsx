import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Layers,
  MapPin,
  MessageCircle,
  MessageSquare,
} from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { ProjectDetailsClient } from "@/components/projects/ProjectDetailsClient";
import { CtaBanner } from "@/components/home/CtaBanner";
import { getWhatsAppHref, siteConfig } from "@/config/site";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: "Project Details",
      description:
        "Completed irrigation installation overview, scope, site gallery, and installed hardware from Design Irrigation.",
    };
  }
  return {
    title: `${project.name} | Completed Project`,
    description: project.summary,
    openGraph: {
      title: `${project.name} | ${siteConfig.name}`,
      description: project.summary,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({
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
  const apiProjectId =
    Number.isFinite(queryId) && queryId > 0
      ? queryId
      : Number.isFinite(slugNumericId) && slugNumericId > 0
      ? slugNumericId
      : null;

  if (apiProjectId !== null) {
    return <ProjectDetailsClient key={apiProjectId} projectId={apiProjectId} />;
  }

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = projects
    .filter((p) => p.id !== project.id && p.sector === project.sector)
    .slice(0, 3);

  const projectDetails = [
    { label: "Client / Facility", value: project.name },
    { label: "Project Sector", value: project.sector },
    { label: "Location", value: project.location },
    { label: "System Architecture", value: project.systemArchitecture },
    {
      label: "Commissioned",
      value: project.year || "Turnkey Completed Installation",
    },
    {
      label: "Delivery Scope",
      value: "Site Survey, Hydraulic Design, Supply & Commissioning",
    },
  ];

  const whatsappHref = getWhatsAppHref(
    `Hello Design Irrigation team, I saw the ${project.name} (${project.location}) project and would like details for a similar installation.`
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
            <Link href="/" className="transition-colors hover:text-[#0F172A]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href="/projects"
              className="transition-colors hover:text-[#0F172A]"
            >
              Our Projects
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#0F172A]">{project.name}</span>
          </nav>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:text-[#0F172A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Projects</span>
          </Link>
        </div>
      </div>

      {/* Top 50/50 Olive-Green Project Split Hero */}
      <section className="border-b border-[#CBE3F2] bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col justify-center bg-[#26619C] px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="mx-auto w-full max-w-xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-[#0076B6] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#CBE3F2]">
                  Project #{String(project.id).padStart(2, "0")} •{" "}
                  {project.sector}
                </span>
                {project.year && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/90">
                    <Calendar className="h-3 w-3 text-[#CBE3F2]" />
                    {project.year}
                  </span>
                )}
              </div>

              <h1 className="mt-5 font-heading text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
                {project.name}
              </h1>

              <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#CBE3F2]">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{project.location}, South India</span>
              </p>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
                {project.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={`/contact?subject=${encodeURIComponent(
                    `Similar Project Enquiry: ${project.name}`
                  )}`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#0076B6] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#26619C]"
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

          <div className="relative min-h-[280px] sm:min-h-[360px] lg:min-h-[430px]">
            <Image
              src={project.image}
              alt={`${project.name} irrigation installation in ${project.location}`}
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Project Images Gallery */}
      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F172A]">
            <span className="h-[2px] w-7 bg-[#0076B6]" />
            <span>Installation Showcase</span>
          </div>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            Project Gallery &amp; Site Views
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {project.gallery.map((imgSrc, idx) => (
              <div
                key={`${imgSrc}-${idx}`}
                className="group relative h-64 overflow-hidden rounded-2xl border border-[#CBE3F2] bg-[#F2F7FA] shadow-xs sm:h-72"
              >
                <Image
                  src={imgSrc}
                  alt={`${project.name} installation view ${idx + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent px-4 py-3 text-xs font-semibold text-white">
                  {idx === 0
                    ? "Primary Zone Coverage"
                    : idx === 1
                      ? "Hydraulic Network & Headworks"
                      : "Completed Turf & Landscape Finish"}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Installation Scope & Technical Details */}
      <section className="border-y border-[#CBE3F2] bg-[#F2F7FA] py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Installation Milestones */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F172A]">
              <span className="h-[2px] w-7 bg-[#0076B6]" />
              <span>Turnkey Execution</span>
            </div>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#0F172A]">
              Installation &amp; Engineering Scope
            </h2>
            <p className="mt-2 text-sm text-[#0F172A]">
              How Design Irrigation delivered {project.name} from initial survey
              through commissioning:
            </p>

            <div className="mt-6 space-y-3.5">
              {project.installationScope.map((step, idx) => (
                <div
                  key={step}
                  className="flex items-start gap-4 rounded-xl border border-[#CBE3F2] bg-white p-4 shadow-2xs"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#26619C] font-heading text-xs font-bold text-white">
                    0{idx + 1}
                  </span>
                  <div className="flex-1 pt-0.5">
                    <p className="text-sm font-medium leading-relaxed text-[#0F172A]">
                      {step}
                    </p>
                  </div>
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#0076B6]" />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Structured Project Specifications */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F172A]">
              <span className="h-[2px] w-7 bg-[#0076B6]" />
              <span>Project Summary</span>
            </div>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#0F172A]">
              Technical &amp; Site Details
            </h2>
            <p className="mt-2 text-sm text-[#0F172A]">
              Verified installation record and architectural parameters:
            </p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-[#CBE3F2] bg-white shadow-xs">
              <div className="flex items-center justify-between bg-[#26619C] px-5 py-3.5 text-white">
                <span className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-wider text-[#CBE3F2]">
                  <Cpu className="h-4 w-4" />
                  <span>Project Dossier</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/85">
                  <Layers className="h-3.5 w-3.5 text-[#CBE3F2]" />
                  South India Portfolio
                </span>
              </div>

              <dl className="divide-y divide-[#CBE3F2]">
                {projectDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="grid grid-cols-1 gap-1 px-5 py-4 even:bg-[#F2F7FA]/60 sm:grid-cols-3 sm:gap-4"
                  >
                    <dt className="text-sm font-semibold text-[#0F172A]">
                      {detail.label}
                    </dt>
                    <dd className="text-sm text-[#0F172A] sm:col-span-2">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Related Sector Projects */}
      {relatedProjects.length > 0 && (
        <section className="border-t border-[#CBE3F2] bg-[#F2F7FA] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-xl font-extrabold text-[#0F172A] sm:text-2xl">
              More {project.sector} Installations
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/projects/${rel.slug}`}
                  className="group flex flex-col items-center text-center"
                >
                  <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <Image
                      src={rel.image}
                      alt={rel.name}
                      fill
                      sizes="144px"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="mt-4 font-heading text-sm font-bold uppercase tracking-wide text-[#0F172A] transition-colors group-hover:text-[#0076B6]">
                    {rel.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#0F172A]">
                    {rel.location}
                    {rel.year ? ` • ${rel.year}` : ""}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </div>
  );
}
