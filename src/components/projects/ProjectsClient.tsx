"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  ArrowRight,
  Handshake,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Home,
  Trees,
  Cpu,
} from "lucide-react";
import { projects, type ProjectSector } from "@/data/projects";

const cardSectorIcons: Record<ProjectSector, React.ReactNode> = {
  "IT & Corporate": <Cpu className="h-8 w-8" strokeWidth={1.6} />,
  "Textiles & Apparel": <Factory className="h-8 w-8" strokeWidth={1.6} />,
  Education: <GraduationCap className="h-8 w-8" strokeWidth={1.6} />,
  "Industrial & Power": <Building2 className="h-8 w-8" strokeWidth={1.6} />,
  "Healthcare & Hospitality": (
    <HeartPulse className="h-8 w-8" strokeWidth={1.6} />
  ),
  "Residences & Estates": <Home className="h-8 w-8" strokeWidth={1.6} />,
  "Civic, Parks & Defense": <Trees className="h-8 w-8" strokeWidth={1.6} />,
};

const archThemes = [
  {
    bg: "bg-[#F0BE42]",
    shadow: "shadow-[0_6px_0_#F8E3A3]",
    iconColor: "text-[#B87D14]",
  },
  {
    bg: "bg-[#4DA375]",
    shadow: "shadow-[0_6px_0_#BFE3CE]",
    iconColor: "text-[#276B47]",
  },
  {
    bg: "bg-[#C87933]",
    shadow: "shadow-[0_6px_0_#ECC8A7]",
    iconColor: "text-[#9C571B]",
  },
  {
    bg: "bg-[#F0BE42]",
    shadow: "shadow-[0_6px_0_#F8E3A3]",
    iconColor: "text-[#B87D14]",
  },
];

export function ProjectsClient() {
  const cityCount = useMemo(() => {
    const cities = new Set<string>();
    for (const p of projects) {
      const normalized = p.location.split(",").pop()?.trim() || p.location;
      cities.add(normalized);
    }
    return cities.size;
  }, []);

  return (
    <div className="relative overflow-hidden bg-[#FAF8F2]">
      {/* Top 50/50 Olive Green & Photo Split Card matching Footer Palette */}
      <div className="bg-white border-b border-[#E6E2D5]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Deep Olive-Green Editorial Panel */}
          <div className="flex flex-col justify-center bg-[#354E33] px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="mx-auto w-full max-w-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ECC95B]">
                Our Projects
              </p>
              <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] leading-[1.08]">
                Our Completed Projects
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
                We are proud to have successfully completed prestigious
                irrigation projects executed across South India, delivering
                innovative irrigation solutions with excellence.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-white">
                <span className="rounded-full bg-[#607D4F] px-3.5 py-1.5">
                  {projects.length} Completed Projects
                </span>
                <span className="rounded-full bg-white/15 px-3.5 py-1.5">
                  {cityCount} Cities Across South India
                </span>
              </div>
            </div>
          </div>

          {/* Right Full-Bleed Irrigation Photo */}
          <div className="relative min-h-[260px] sm:min-h-[340px] lg:min-h-[400px]">
            <Image
              src="/images/solutions/landscape.jpg"
              alt="Completed irrigation projects across South India"
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Main Content Area: Arch Project Cards */}
      <div className="relative z-30 mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, idx) => {
            const theme = archThemes[idx % archThemes.length];
            return (
              <div
                key={project.id}
                className={`group flex flex-col items-center justify-between rounded-t-[150px] rounded-b-xl px-6 pb-8 pt-10 text-center transition-transform duration-300 hover:-translate-y-1.5 ${theme.bg} ${theme.shadow}`}
              >
                {/* Top Circular Emblem with Project Number Badge */}
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white/95 shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <span className={theme.iconColor}>
                    {cardSectorIcons[project.sector]}
                  </span>
                  <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#1D2D1B] font-heading text-[10px] font-bold text-white shadow-xs">
                    {String(project.id).padStart(2, "0")}
                  </span>
                </div>

                {/* Centered Sector, Name & Location */}
                <div className="mt-6 flex-1">
                  <span className="inline-block rounded-full bg-white/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]">
                    {project.sector}
                  </span>
                  <h2 className="mt-2.5 font-heading text-base font-extrabold leading-snug text-[#1A1A1A] line-clamp-2 sm:text-lg">
                    {project.name}
                  </h2>
                  <p className="mt-2 inline-flex items-center justify-center gap-1 text-xs font-semibold text-[#1A1A1A]/80">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      {project.location}
                      {project.year ? ` • ${project.year}` : ""}
                    </span>
                  </p>
                </div>

                {/* Centered Enquire Action Pill */}
                <Link
                  href={`/contact?subject=${encodeURIComponent(
                    `Project Reference: ${project.name}`
                  )}`}
                  aria-label={`Enquire about ${project.name}`}
                  className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-1.5 text-[11px] font-bold text-[#1D2D1B] shadow-xs transition-colors hover:bg-[#1D2D1B] hover:text-white"
                >
                  <span>Enquire</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Bottom Brand Promise Strip */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#ECC95B] bg-white text-[#2F462F] shadow-sm">
              <Handshake className="h-6 w-6" />
            </div>
            <div>
              <p className="font-heading text-xl font-bold text-[#1D2D1B]">
                Building a{" "}
                <span className="text-[#2F462F]">Greener Future</span>
              </p>
              <p className="text-sm text-[#5A6558]">
                Together, for sustainable growth.
              </p>
            </div>
          </div>

          <Link
            href="/contact?subject=New%20Irrigation%20Project"
            className="inline-flex items-center gap-2.5 rounded-md bg-[#ECC95B] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.15em] text-[#1D2D1B] shadow-sm hover:bg-[#F5D673] transition-colors"
          >
            <span>Start Your Project With Us</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Bottom Flowing Golden-Olive Wave Accent */}
      <div className="pointer-events-none relative h-16 w-full overflow-hidden">
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          <path
            d="M0,75 C320,95 650,35 980,55 C1190,68 1330,22 1440,8 L1440,100 L0,100 Z"
            fill="url(#projectsBottomWave)"
          />
          <defs>
            <linearGradient
              id="projectsBottomWave"
              x1="0"
              y1="0"
              x2="1"
              y2="0"
            >
              <stop offset="0%" stopColor="#ECC95B" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#607D4F" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#2F462F" stopOpacity="0.95" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
