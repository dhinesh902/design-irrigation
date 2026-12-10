"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Droplets, ShieldCheck, Cpu } from "lucide-react";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#0E3820] text-white">
      {/* Full-bleed background photography */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-irrigation.jpg"
          alt="Modern agricultural and landscape precision irrigation system watering lush green fields"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2E19]/92 via-[#14532D]/78 to-[#0B2E19]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2E19]/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        <div className="max-w-3xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-100 backdrop-blur-sm"
          >
            <Droplets className="h-3.5 w-3.5 text-[#38BDF8]" />
            Precision Agricultural & Landscape Water Systems
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]"
          >
            Smart Irrigation.{" "}
            <span className="text-[#4ADE80]">Sustainable Future.</span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-emerald-50/90 sm:text-xl"
          >
            Delivering innovative irrigation solutions for agriculture,
            landscapes, and efficient water management.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-lg bg-[#22A447] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-black/20 hover:bg-[#1c8e3c] transition-all"
            >
              Explore Our Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact?subject=Free%20Consultation"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-sm hover:bg-white hover:text-[#14532D] transition-all"
            >
              Get a Free Consultation
            </Link>
          </motion.div>

          {/* Subtle engineering capability strip */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-14 grid grid-cols-1 gap-4 border-t border-white/15 pt-8 sm:grid-cols-3"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#4ADE80]">
                <Droplets className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Precision Delivery
                </p>
                <p className="text-xs text-emerald-100/75">
                  Drip, rotor & micro-irrigation
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#38BDF8]">
                <Cpu className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Smart Automation
                </p>
                <p className="text-xs text-emerald-100/75">
                  Weather & soil-moisture control
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#4ADE80]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  End-to-End Headworks
                </p>
                <p className="text-xs text-emerald-100/75">
                  Pumps, filtration & hydraulic valves
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
