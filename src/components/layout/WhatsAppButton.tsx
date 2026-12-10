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
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#22A447] px-4 py-3 text-sm font-semibold text-white shadow-lg ring-1 ring-white/20 hover:bg-[#1b8a3b] hover:scale-[1.03] transition-all"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
