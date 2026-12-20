"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Handshake, MapPin } from "lucide-react";
import { projects } from "@/data/projects";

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
    <div className="relative overflow-hidden bg-white">
      {/* Top 50/50 Olive Green & Photo Split Card */}
      <div className="border-b border-[#D5E5E9] bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Deep Olive-Green Editorial Panel */}
          <div className="flex flex-col justify-center bg-[#102D3A] px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="mx-auto w-full max-w-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3D91A5]">
                Our Projects
              </p>
              <h1 className="mt-4 font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                Our Completed Projects
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
                We are proud to have successfully completed prestigious
                irrigation projects executed across South India, delivering
                innovative irrigation solutions with excellence.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-white">
                <span className="rounded-full bg-[#1D5368] px-3.5 py-1.5">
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

      {/* Main Content Area: 5-Column Circular Photo Project Showcase */}
      <div className="relative z-30 mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="group flex flex-col items-center text-center"
            >
              {/* Clean Circular Project Image */}
              <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-[#F0F7F9] bg-[#F0F7F9] shadow-sm transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  sizes="144px"
                  className="object-cover object-center"
                />
              </div>

              {/* Centered Uppercase Bold Name + Location Name */}
              <h2 className="mt-5 font-heading text-sm font-bold uppercase leading-snug tracking-wide text-[#102D3A] line-clamp-2 transition-colors group-hover:text-[#1D5368] sm:text-[15px]">
                {project.name}
              </h2>
              <p className="mt-2 inline-flex items-center justify-center gap-1 text-xs font-medium text-[#627D89]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1D5368]" />
                <span>
                  {project.location}
                  {project.year ? ` • ${project.year}` : ""}
                </span>
              </p>
            </Link>
          ))}
        </div>

        {/* Bottom Brand Promise Strip */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-[#D5E5E9] pt-10 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#3D91A5] bg-[#F0F7F9] text-[#102D3A] shadow-sm">
              <Handshake className="h-6 w-6" />
            </div>
            <div>
              <p className="font-heading text-xl font-bold text-[#102D3A]">
                Building a{" "}
                <span className="text-[#102D3A]">Greener Future</span>
              </p>
              <p className="text-sm text-[#627D89]">
                Together, for sustainable growth.
              </p>
            </div>
          </div>

          <Link
            href="/contact?subject=New%20Irrigation%20Project"
            className="inline-flex items-center gap-2.5 rounded-md bg-[#286F85] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.15em] text-white shadow-sm hover:bg-[#1D5368] transition-colors"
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
              <stop offset="0%" stopColor="#3D91A5" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#1D5368" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#102D3A" stopOpacity="0.95" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
