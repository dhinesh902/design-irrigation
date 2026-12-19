"use client";

import { useState } from "react";
import { MapPin, ExternalLink, Navigation } from "lucide-react";
import { siteConfig } from "@/config/site";

export function ContactMapCard() {
  const { headOffice, branchOffice } = siteConfig.contact;
  const [activeOffice, setActiveOffice] = useState<"head" | "branch">("head");

  const current = activeOffice === "head" ? headOffice : branchOffice;

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E6E2D5] bg-white shadow-[0_14px_40px_rgba(29,45,27,0.06)]">
      {/* Segmented Control Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E2D5] bg-[#FAF8F2] px-5 py-4">
        <div className="inline-flex rounded-xl border border-[#E6E2D5] bg-white p-1 shadow-2xs">
          <button
            type="button"
            onClick={() => setActiveOffice("head")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
              activeOffice === "head"
                ? "bg-[#2F462F] text-white shadow-xs"
                : "text-[#5A6558] hover:text-[#2F462F]"
            }`}
          >
            <MapPin className="h-3.5 w-3.5" />
            Head Office • Erode
          </button>
          <button
            type="button"
            onClick={() => setActiveOffice("branch")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
              activeOffice === "branch"
                ? "bg-[#2F462F] text-white shadow-xs"
                : "text-[#5A6558] hover:text-[#2F462F]"
            }`}
          >
            <MapPin className="h-3.5 w-3.5" />
            Branch Office • Coimbatore
          </button>
        </div>

        <a
          href={current.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E2D5] bg-white px-3.5 py-2 text-xs font-semibold text-[#2F462F] hover:border-[#ECC95B] hover:bg-[#ECC95B] hover:text-[#1D2D1B] transition-colors"
        >
          <Navigation className="h-3.5 w-3.5" />
          <span>Directions</span>
          <ExternalLink className="h-3 w-3 opacity-70" />
        </a>
      </div>

      {/* Interactive Map View */}
      <div className="relative h-72 w-full bg-[#FAF8F2] sm:h-80">
        <iframe
          key={current.embedUrl}
          title={`Design Irrigation ${current.label}`}
          src={current.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
          allowFullScreen
        />

        {/* Floating Glass Office Badge */}
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-sm rounded-2xl border border-[#E6E2D5] bg-white/95 p-3.5 shadow-lg backdrop-blur-md">
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#2F462F] text-[#ECC95B]">
              <MapPin className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#2F462F]">{current.label}</p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-[#5A6558]">
                {current.address}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
