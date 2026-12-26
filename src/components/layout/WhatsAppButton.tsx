"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppHref } from "@/config/site";

export function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Design Irrigation on WhatsApp"
      className="group fixed bottom-5 right-4 z-[60] flex items-center gap-2.5 sm:right-5"
    >
      <span className="pointer-events-none hidden rounded-full bg-[#26619C] px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100 sm:inline-block">
        WhatsApp Enquiry
      </span>
      <span className="flex h-13 w-13 items-center justify-center rounded-full bg-[#0076B6] text-white shadow-[0_10px_28px_rgba(38,97,156,0.28)] ring-2 ring-[#CBE3F2] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#26619C] sm:h-14 sm:w-14">
        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2} />
      </span>
    </a>
  );
}
