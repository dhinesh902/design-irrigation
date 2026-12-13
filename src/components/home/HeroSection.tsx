"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { projects } from "@/data/projects";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const previewProjects = projects.slice(0, 7);

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Top Split Hero: Crisp White Left + Curved Aqua/Green Ribbon + Sunlit Sprinkler Photo Right */}
      <div className="relative min-h-[500px] lg:min-h-[560px]">
        {/* Right-half full-bleed background photography */}
        <div className="relative h-72 w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[58%]">
          <Image
            src="https://powerful-amusement-4a345eda17.media.strapiapp.com/wepik_2022513_9459_2ae6fcf46b.jpg"
            alt="Modern agricultural and landscape precision sprinkler irrigation system"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center"
          />
          {/* Soft white-to-transparent curved blend on desktop */}
          <svg
            viewBox="0 0 180 600"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-1 z-10 hidden h-full w-40 lg:block"
          >
            <path
              d="M0,0 L145,0 C75,180 40,360 95,600 L0,600 Z"
              fill="#FFFFFF"
            />
            <path
              d="M145,0 C75,180 40,360 95,600"
              fill="none"
              stroke="url(#heroRibbonGrad)"
              strokeWidth="18"
              strokeOpacity="0.45"
            />
            <defs>
              <linearGradient
                id="heroRibbonGrad"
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

        {/* Left Content Container */}
        <div className="relative z-20 mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-36 lg:pt-20">
          <div className="max-w-xl">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-3 text-sm font-semibold text-[#1B7F37]"
            >
              <span className="h-[2px] w-8 bg-[#22A447]" />
              <span>Smart Irrigation Solutions</span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl lg:text-[3.5rem] leading-[1.08]"
            >
              Smart Irrigation.{" "}
              <span className="block text-[#1B7F37]">Sustainable Future.</span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-5 max-w-lg text-base leading-relaxed text-[#4B5563] sm:text-lg"
            >
              Delivering innovative irrigation solutions for agriculture,
              landscapes, and efficient water management.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/products"
                className="inline-flex items-center gap-3 rounded-full bg-[#1B7F37] py-2.5 pl-6 pr-2.5 text-sm font-semibold text-white shadow-md hover:bg-[#14532D] transition-all"
              >
                <span>Explore Our Products</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1B7F37]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>

              <Link
                href="/contact?subject=Free%20Consultation"
                className="inline-flex items-center gap-3 rounded-full border border-[#22A447]/60 bg-white py-2.5 pl-6 pr-2.5 text-sm font-semibold text-[#14532D] hover:bg-[#F5F8F5] transition-all"
              >
                <span>Get a Free Consultation</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EAF7ED] text-[#1B7F37]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Overlapping Floating "Our Completed Projects" Showcase Strip */}
      <div className="relative z-30 mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:-mt-20 lg:px-8 lg:pb-16">
        <div className="rounded-3xl border border-[#E2EBE2] bg-white p-5 shadow-[0_18px_50px_rgba(20,83,45,0.08)] sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#22A447]" />
              <h2 className="font-heading text-xl font-extrabold text-[#111827] sm:text-2xl">
                Our Completed{" "}
                <span className="text-[#1B7F37]">Projects</span>
              </h2>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4E2D6] bg-white px-4 py-2 text-xs font-semibold text-[#14532D] hover:border-[#22A447] hover:bg-[#F5F8F5] transition-colors"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#22A447]" />
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
            {previewProjects.map((project) => (
              <Link
                key={project.id}
                href="/projects"
                className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#DCE7DD] bg-white p-3.5 shadow-[0_4px_16px_rgba(20,83,45,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22A447]/70 hover:shadow-[0_10px_24px_rgba(20,83,45,0.1)]"
              >
                <div className="absolute inset-x-0 top-0 h-0.5 bg-[#14532D]/15 transition-colors group-hover:bg-[#22A447]" />
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate rounded-md bg-[#F5F8F5] px-2 py-0.5 text-[10px] font-semibold text-[#168AAD] border border-[#E2EBE2]">
                      {project.sector}
                    </span>
                    <span className="font-heading text-[10px] font-bold text-[#9CA3AF] group-hover:text-[#14532D]">
                      {String(project.id).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-2.5 font-heading text-xs font-bold text-[#111827] group-hover:text-[#14532D] line-clamp-2 leading-snug">
                    {project.name}
                  </p>
                </div>
                <p className="mt-3 flex items-center gap-1 border-t border-[#F0F5F0] pt-2 text-[11px] font-medium text-[#4B5563]">
                  <MapPin className="h-3 w-3 shrink-0 text-[#22A447]" />
                  <span className="truncate">
                    {project.location}
                    {project.year ? `.${project.year}` : ""}
                  </span>
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Fresh Green Flowing Wave Accent */}
      <div className="pointer-events-none relative h-10 w-full overflow-hidden">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          <path
            d="M0,45 C280,85 620,10 960,42 C1180,62 1320,24 1440,12 L1440,80 L0,80 Z"
            fill="url(#heroBottomWave)"
          />
          <defs>
            <linearGradient id="heroBottomWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#86EFAC" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#22A447" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#14532D" stopOpacity="0.85" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
