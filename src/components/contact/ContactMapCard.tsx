"use client";

import { useState } from "react";
import { MapPin, ExternalLink, Navigation } from "lucide-react";
import { siteConfig } from "@/config/site";

export function ContactMapCard() {
  const { headOffice, branchOffice } = siteConfig.contact;
  const [activeOffice, setActiveOffice] = useState<"head" | "branch">("head");

  const current = activeOffice === "head" ? headOffice : branchOffice;

  return (
    <div className="overflow-hidden rounded-3xl border border-[#DCE7DD] bg-white shadow-[0_18px_50px_rgba(20,83,45,0.08)]">
      {/* Sleek Segmented Control Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2EBE2] bg-[#FAFDF9] px-5 py-4">
        <div className="inline-flex rounded-xl border border-[#DCE7DD] bg-white p-1 shadow-2xs">
          <button
            type="button"
            onClick={() => setActiveOffice("head")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
              activeOffice === "head"
                ? "bg-[#14532D] text-white shadow-xs"
                : "text-[#4B5563] hover:text-[#14532D]"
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
                ? "bg-[#14532D] text-white shadow-xs"
                : "text-[#4B5563] hover:text-[#14532D]"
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
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4E2D6] bg-white px-3.5 py-2 text-xs font-semibold text-[#14532D] hover:border-[#22A447] hover:bg-[#F0F9F2] transition-colors"
        >
          <Navigation className="h-3.5 w-3.5 text-[#22A447]" />
          <span>Directions</span>
          <ExternalLink className="h-3 w-3 opacity-70" />
        </a>
      </div>

      {/* Interactive Map View */}
      <div className="relative h-72 w-full bg-[#F5F8F5] sm:h-80">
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
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-sm rounded-2xl border border-[#DCE7DD] bg-white/95 p-3.5 shadow-lg backdrop-blur-md">
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#14532D] text-white">
              <MapPin className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#14532D]">{current.label}</p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-[#4B5563]">
                {current.address}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
