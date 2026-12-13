"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Search,
  ArrowRight,
  Handshake,
  X,
  SlidersHorizontal,
  ChevronDown,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Home,
  Trees,
  Cpu,
  Calendar,
} from "lucide-react";
import {
  projects,
  projectSectors,
  type ProjectSector,
} from "@/data/projects";

const sectorIcons: Record<ProjectSector, React.ReactNode> = {
  "IT & Corporate": <Cpu className="h-4 w-4" />,
  "Textiles & Apparel": <Factory className="h-4 w-4" />,
  Education: <GraduationCap className="h-4 w-4" />,
  "Industrial & Power": <Building2 className="h-4 w-4" />,
  "Healthcare & Hospitality": <HeartPulse className="h-4 w-4" />,
  "Residences & Estates": <Home className="h-4 w-4" />,
  "Civic, Parks & Defense": <Trees className="h-4 w-4" />,
};

export function ProjectsClient() {
  const [selectedSector, setSelectedSector] = useState<"all" | ProjectSector>(
    "all"
  );
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const cityOptions = useMemo(() => {
    const cities = new Set<string>();
    for (const p of projects) {
      const normalized = p.location.split(",").pop()?.trim() || p.location;
      cities.add(normalized);
    }
    return Array.from(cities).sort((a, b) => a.localeCompare(b));
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesSector =
        selectedSector === "all" || project.sector === selectedSector;
      if (!matchesSector) return false;

      const projectCity =
        project.location.split(",").pop()?.trim() || project.location;
      const matchesCity =
        selectedCity === "all" || projectCity === selectedCity;
      if (!matchesCity) return false;

      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.location.toLowerCase().includes(q) ||
        project.sector.toLowerCase().includes(q) ||
        (project.year && project.year.includes(q))
      );
    });
  }, [selectedSector, selectedCity, searchQuery]);

  const hasActiveFilters =
    selectedSector !== "all" ||
    selectedCity !== "all" ||
    searchQuery.trim() !== "";

  return (
    <div className="relative overflow-hidden bg-[#F5F8F5]">
      {/* Split White-to-Sprinkler Hero */}
      <div className="relative overflow-hidden bg-white">
        <div className="relative min-h-[340px] lg:min-h-[390px]">
          <div className="relative h-56 w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[52%]">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyAre3x7wjUWGsc9FYr7KMJcndqV-mTrGiJ4c5kDYxp0j1VaJwv_Z1vlIj&s=10"
              alt="Completed irrigation projects across South India"
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="object-cover object-center w-full h-full"
            />
            <svg
              viewBox="0 0 180 420"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1 z-10 hidden h-full w-36 lg:block"
            >
              <path
                d="M0,0 L140,0 C75,130 45,260 95,420 L0,420 Z"
                fill="#FFFFFF"
              />
              <path
                d="M140,0 C75,130 45,260 95,420"
                fill="none"
                stroke="url(#projectsRibbonGrad)"
                strokeWidth="16"
                strokeOpacity="0.45"
              />
              <defs>
                <linearGradient
                  id="projectsRibbonGrad"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#168AAD" />
                  <stop offset="55%" stopColor="#22A447" />
                  <stop offset="100%" stopColor="#86EFAC" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="relative z-20 mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#1B7F37]">
                <span className="h-[2px] w-7 bg-[#22A447]" />
                <span>Our Projects</span>
              </div>

              <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl leading-[1.1]">
                Our Completed{" "}
                <span className="text-[#1B7F37]">Projects</span>
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
                We are proud to have successfully completed prestigious
                irrigation projects executed across South India, delivering
                innovative irrigation solutions with excellence.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area Overlapping Hero Edge */}
      <div className="relative z-30 mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:-mt-14 lg:px-8">
        {/* Corporate Filter Control Card */}
        <div className="mb-10 overflow-hidden rounded-2xl border border-[#D4E2D6] bg-white shadow-[0_20px_50px_rgba(20,83,45,0.1)]">
          {/* Executive Forest-Green Header & Search/City Controls */}
          <div className="bg-[#14532D] px-5 py-5 text-white sm:px-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3.5 sm:items-center">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#4ADE80] ring-1 ring-white/15">
                  <SlidersHorizontal className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4ADE80]">
                      South India Portfolio Directory
                    </p>
                    <span className="hidden h-3 w-[1px] bg-white/25 sm:inline-block" />
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-100">
                      {cityOptions.length} Cities Covered
                    </span>
                  </div>
                  <p className="mt-1 font-heading text-base font-bold text-white sm:text-lg">
                    Showing{" "}
                    <span className="text-[#4ADE80] tabular-nums">
                      {filteredProjects.length}
                    </span>{" "}
                    of {projects.length} Completed Irrigation Projects
                  </p>
                </div>
              </div>

              {/* Search & City Controls */}
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                {/* City Select */}
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#22A447]" />
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    aria-label="Filter projects by city"
                    className="h-10 w-full appearance-none rounded-lg border border-white/15 bg-white pl-9 pr-9 text-xs font-semibold text-[#111827] shadow-sm focus:border-[#22A447] focus:outline-none sm:w-48"
                  >
                    <option value="all">All Cities ({cityOptions.length})</option>
                    {cityOptions.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5563]" />
                </div>

                {/* Search Input */}
                <div className="relative w-full sm:w-64">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5563]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search client, city, year..."
                    aria-label="Search projects"
                    className="h-10 w-full rounded-lg border border-white/15 bg-white pl-10 pr-9 text-xs font-medium text-[#111827] placeholder:text-gray-400 shadow-sm focus:border-[#22A447] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#14532D]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSector("all");
                      setSelectedCity("all");
                      setSearchQuery("");
                    }}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3.5 text-xs font-semibold text-white hover:bg-white hover:text-[#14532D] transition-colors"
                  >
                    <X className="h-3.5 w-3.5" />
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Architectural Sector Matrix */}
          <div className="bg-white px-5 py-4 sm:px-7 sm:py-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#4B5563]">
                Filter by Industry Sector
              </span>
              {hasActiveFilters && (
                <span className="text-xs font-semibold text-[#168AAD]">
                  Active Filter:{" "}
                  {selectedSector === "all" ? "All Sectors" : selectedSector}
                  {selectedCity !== "all" ? ` • ${selectedCity}` : ""}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-4">
              <button
                type="button"
                onClick={() => setSelectedSector("all")}
                className={`group flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${selectedSector === "all"
                  ? "border-[#22A447] bg-[#F0F9F2] text-[#14532D] ring-1 ring-[#22A447]/30"
                  : "border-[#E2EBE2] bg-[#FAFDF9] text-[#1F2937] hover:border-[#22A447]/50 hover:bg-white"
                  }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <Building2
                    className={`h-4 w-4 shrink-0 ${selectedSector === "all"
                      ? "text-[#22A447]"
                      : "text-[#168AAD]"
                      }`}
                  />
                  <span className="truncate">All Sectors</span>
                </span>
                <span
                  className={`ml-2 shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold tabular-nums ${selectedSector === "all"
                    ? "bg-[#14532D] text-white"
                    : "bg-white text-[#4B5563] border border-[#E2EBE2]"
                    }`}
                >
                  {projects.length}
                </span>
              </button>

              {projectSectors.map((sector) => {
                const count = projects.filter(
                  (p) => p.sector === sector
                ).length;
                const isActive = selectedSector === sector;
                return (
                  <button
                    key={sector}
                    type="button"
                    onClick={() => setSelectedSector(sector)}
                    className={`group flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${isActive
                      ? "border-[#22A447] bg-[#F0F9F2] text-[#14532D] ring-1 ring-[#22A447]/30"
                      : "border-[#E2EBE2] bg-[#FAFDF9] text-[#1F2937] hover:border-[#22A447]/50 hover:bg-white"
                      }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className={`shrink-0 ${isActive ? "text-[#22A447]" : "text-[#168AAD]"
                          }`}
                      >
                        {sectorIcons[sector]}
                      </span>
                      <span className="truncate">{sector}</span>
                    </span>
                    <span
                      className={`ml-2 shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold tabular-nums ${isActive
                        ? "bg-[#14532D] text-white"
                        : "bg-white text-[#4B5563] border border-[#E2EBE2]"
                        }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Premium Corporate Project Cards (Image-Free) */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#D4E2D6] bg-white p-12 text-center">
            <h2 className="font-heading text-lg font-bold text-[#14532D]">
              No matching projects found
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              Try adjusting your city, sector, or search query.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedSector("all");
                setSelectedCity("all");
                setSearchQuery("");
              }}
              className="mt-4 rounded-xl bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE7DD] bg-white shadow-[0_6px_24px_rgba(20,83,45,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#22A447]/70 hover:shadow-[0_16px_36px_rgba(20,83,45,0.12)]"
              >
                {/* Left Vertical Corporate Accent Bar */}
                <div className="absolute inset-y-0 left-0 w-1 bg-[#14532D]/15 transition-colors duration-300 group-hover:bg-[#22A447]" />

                <div className="p-6 pl-7">
                  {/* Top Metadata Header */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 rounded-lg bg-[#F5F8F5] px-2.5 py-1.5 text-[11px] font-semibold text-[#14532D] border border-[#E2EBE2]">
                      <span className="text-[#168AAD]">
                        {sectorIcons[project.sector]}
                      </span>
                      <span>{project.sector}</span>
                    </div>

                    <span className="rounded-md bg-[#F5F8F5] px-2 py-1 font-heading text-[11px] font-bold tracking-wider text-[#6B7280] tabular-nums group-hover:bg-[#14532D] group-hover:text-white transition-colors">
                      PRJ-{String(project.id).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Client / Project Title */}
                  <h2 className="mt-4 font-heading text-[17px] font-bold leading-snug text-[#111827] group-hover:text-[#14532D] transition-colors">
                    {project.name}
                  </h2>

                  {project.year && (
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#168AAD]">
                      <Calendar className="h-3.5 w-3.5" />
                      Completed {project.year}
                    </p>
                  )}
                </div>

                {/* Bottom Corporate Footer Strip */}
                <div className="flex items-center justify-between gap-3 border-t border-[#EDF3EE] bg-[#FAFDF9] px-6 py-3.5 pl-7">
                  <div className="flex min-w-0 items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-[#22A447]" />
                    <span className="truncate text-xs font-semibold text-[#374151]">
                      {project.location}
                    </span>
                  </div>

                  <Link
                    href={`/contact?subject=${encodeURIComponent(
                      `Project Reference: ${project.name}`
                    )}`}
                    aria-label={`Enquire about ${project.name}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-[#14532D] border border-[#D4E2D6] shadow-xs transition-all group-hover:border-[#22A447] group-hover:bg-[#22A447] group-hover:text-white"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Brand Promise Strip */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#22A447]/40 bg-white text-[#1B7F37] shadow-sm">
              <Handshake className="h-6 w-6" />
            </div>
            <div>
              <p className="font-heading text-xl font-bold text-[#111827]">
                Building a{" "}
                <span className="text-[#1B7F37]">Greener Future</span>
              </p>
              <p className="text-sm text-[#4B5563]">
                Together, for sustainable growth.
              </p>
            </div>
          </div>

          <Link
            href="/contact?subject=New%20Irrigation%20Project"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#1B7F37] py-2 pl-2 pr-5 text-sm font-semibold text-white shadow-sm hover:bg-[#14532D] transition-colors"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1B7F37]">
              <ArrowRight className="h-4 w-4" />
            </span>
            <span>Start Your Project With Us</span>
          </Link>
        </div>
      </div>

      {/* Bottom Flowing Green Wave Accent */}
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
              <stop offset="0%" stopColor="#86EFAC" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#22A447" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#14532D" stopOpacity="0.95" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
