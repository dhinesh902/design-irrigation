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
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2.5"
    >
      <span className="pointer-events-none hidden rounded-full bg-[#2F462F] px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100 sm:inline-block">
        WhatsApp Enquiry
      </span>
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#354E33] text-[#ECC95B] shadow-[0_10px_28px_rgba(29,45,27,0.3)] ring-2 ring-[#ECC95B]/80 transition-all duration-200 group-hover:scale-105 group-hover:bg-[#ECC95B] group-hover:text-[#1D2D1B]">
        <MessageCircle className="h-6 w-6" strokeWidth={2} />
      </span>
    </a>
  );
}
