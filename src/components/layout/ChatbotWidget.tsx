"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  ChevronRight,
  Compass,
  Droplets,
  MapPin,
  MessageSquareText,
  RotateCcw,
  Sparkles,
  Sprout,
  X,
} from "lucide-react";
import { products } from "@/data/products";
import { getWhatsAppHref, siteConfig } from "@/config/site";

interface ChatActionLink {
  label: string;
  href: string;
  external?: boolean;
}

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  links?: ChatActionLink[];
}

const starterCards = [
  {
    title: "Explore Products",
    subtitle: "Rotors, drip & valves",
    prompt: "Products & Catalog",
    icon: Droplets,
  },
  {
    title: "Landscape & Golf",
    subtitle: "Turf & central control",
    prompt: "Landscape Irrigation",
    icon: Compass,
  },
  {
    title: "Farm Drip Systems",
    subtitle: "Inline & filtration",
    prompt: "Agricultural Drip",
    icon: Sprout,
  },
  {
    title: "Offices & Quote",
    subtitle: "Erode & Coimbatore",
    prompt: "Offices & Quote",
    icon: MapPin,
  },
];

const quickFollowUps = [
  "Golf & Turf",
  "Completed Projects",
  "Request BOQ Quote",
];

function generateBotReply(query: string): Omit<ChatMessage, "id" | "sender"> {
  const q = query.toLowerCase();

  const matchingProducts = products
    .filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    )
    .slice(0, 3);

  if (q.includes("landscape") || q.includes("lawn") || q.includes("garden")) {
    return {
      text: "Our Landscape Irrigation division delivers matched-precipitation rotors, rotary nozzles, subsurface drip, and weather-smart Wi-Fi controllers for campuses, villas, and resorts.",
      links: [
        {
          label: "Landscape Division Overview",
          href: "/divisions/landscape-irrigation",
        },
        { label: "View Sprinklers Catalog", href: "/products?category=sprinklers" },
        {
          label: "Request Landscape Quote",
          href: "/contact?subject=Landscape%20Irrigation%20Enquiry",
        },
      ],
    };
  }

  if (
    q.includes("agri") ||
    q.includes("farm") ||
    q.includes("orchard") ||
    q.includes("drip")
  ) {
    return {
      text: "For Agriculture & Drip systems, we supply DI-Flow PC Inline Driplines, micro emitters, hydrocyclone sand separators, centrifugal pumps, and automated block valves.",
      links: [
        {
          label: "Agriculture Division Overview",
          href: "/divisions/agricultural-irrigation",
        },
        { label: "Drip Irrigation Systems", href: "/products?category=drip-systems" },
        {
          label: "Request Farm Survey & BOQ",
          href: "/contact?subject=Agricultural%20Irrigation%20Enquiry",
        },
      ],
    };
  }

  if (q.includes("golf") || q.includes("turf") || q.includes("stadium")) {
    return {
      text: "Our Golf & Sports Turf portfolio features two-wire central decoder controllers, high-throw gear-driven rotors, booster pump stations, and moisture telemetry.",
      links: [
        { label: "Golf Division Overview", href: "/divisions/golf-irrigation" },
        { label: "Controllers Range", href: "/products?category=controllers" },
        {
          label: "Golf Specialist Enquiry",
          href: "/contact?subject=Golf%20Irrigation%20Projects",
        },
      ],
    };
  }

  if (
    q.includes("office") ||
    q.includes("address") ||
    q.includes("erode") ||
    q.includes("coimbatore") ||
    q.includes("location") ||
    q.includes("buy") ||
    q.includes("quote") ||
    q.includes("boq") ||
    q.includes("price") ||
    q.includes("contact")
  ) {
    return {
      text: `You can reach our Erode Head Office (${siteConfig.contact.headOffice.address}) or Coimbatore Branch Office (${siteConfig.contact.branchOffice.address}) Mon–Sat, 9:00 AM – 6:00 PM at ${siteConfig.contact.phone}.`,
      links: [
        { label: "Where to Buy & Maps", href: "/where-to-buy" },
        { label: "Open Contact Form", href: "/contact" },
        {
          label: "WhatsApp Sales Desk",
          href: getWhatsAppHref(
            "Hello Design Irrigation team, I would like a product quote."
          ),
          external: true,
        },
      ],
    };
  }

  if (q.includes("project") || q.includes("client") || q.includes("portfolio")) {
    return {
      text: "We have completed 66+ turnkey irrigation installations across South India for corporate IT campuses, textile mills, educational trusts, estates, and civic parks.",
      links: [
        { label: "Explore All 66 Projects", href: "/projects" },
        {
          label: "Discuss Your Project",
          href: "/contact?subject=New%20Irrigation%20Project",
        },
      ],
    };
  }

  if (matchingProducts.length > 0) {
    return {
      text: `I found ${matchingProducts.length} matching product${
        matchingProducts.length > 1 ? "s" : ""
      } in our irrigation catalog:`,
      links: [
        ...matchingProducts.map((p) => ({
          label: p.name,
          href: `/products/${p.slug}`,
        })),
        { label: "View Full Product Catalog", href: "/products" },
      ],
    };
  }

  if (
    q.includes("product") ||
    q.includes("catalog") ||
    q.includes("pump") ||
    q.includes("filter") ||
    q.includes("valve") ||
    q.includes("controller")
  ) {
    return {
      text: "Explore our 8 core product lines: Sprinklers, Drip Systems, Controllers, Valves, Filters, Pumps, Pipes & Fittings, and Sensors & Automation.",
      links: [
        { label: "Open Product Catalog", href: "/products" },
        { label: "Explore Solutions", href: "/solutions" },
      ],
    };
  }

  return {
    text: "Our engineering desk can assist with hydraulic sizing, BOQs, and turnkey site execution. Choose an option below or message our team directly.",
    links: [
      { label: "Contact Engineering Team", href: "/contact" },
      { label: "Browse Product Catalog", href: "/products" },
      {
        label: "Chat on WhatsApp",
        href: getWhatsAppHref(query),
        external: true,
      },
    ],
  };
}

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement | null>(null);
  const msgCounterRef = useRef(0);

  useEffect(() => {
    if (!isOpen) return;
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const nextUserId = ++msgCounterRef.current;
    const nextBotId = ++msgCounterRef.current;

    const userMsg: ChatMessage = {
      id: `u-${nextUserId}`,
      sender: "user",
      text: trimmed,
    };

    const reply = generateBotReply(trimmed);
    const botMsg: ChatMessage = {
      id: `b-${nextBotId}`,
      sender: "bot",
      ...reply,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setMessages([]);
    setInput("");
  };

  return (
    <div className="relative flex flex-col items-end">
      {/* GoDaddy-Inspired Clean White Corporate Assistant Dialog */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Design Irrigation Assistant"
          className="fixed bottom-40 right-4 z-[60] flex h-[480px] max-h-[calc(100vh-12rem)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-[22px] border border-[#E5E7EB] bg-white shadow-[0_24px_70px_rgba(15,23,42,0.22)] sm:bottom-5 sm:right-24 sm:h-[500px] sm:max-h-[calc(100vh-8.5rem)] sm:w-[400px]"
        >
          {/* Crisp White Corporate Header with Olive-Gold Sparkle Emblem */}
          <div className="flex items-center justify-between gap-3 border-b border-[#EFECE2] bg-gradient-to-r from-[#FAFBF9] via-white to-[#FAF8F2] px-5 py-3.5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2F462F] to-[#637D3B] text-[#ECC95B] shadow-xs">
                <Sparkles className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <div className="flex items-center gap-2">
                  <p className="font-heading text-sm font-extrabold tracking-tight text-[#111827]">
                    Design Irrigation Guide
                  </p>
                  <span className="rounded-full bg-[#EFF6F0] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#2F462F]">
                    24/7
                  </span>
                </div>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium text-[#5A6558]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                  Sales &amp; Engineering Desk
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="New conversation"
                  title="New chat"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#5A6558] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#5A6558] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Main Conversation Canvas */}
          <div className="flex-1 overflow-y-auto bg-white px-5 py-5">
            {messages.length === 0 ? (
              /* Executive Welcome State (GoDaddy Airo Pattern) */
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FAF8F2] text-[#354E33] ring-1 ring-[#E6E2D5]">
                    <Sparkles className="h-5 w-5 text-[#637D3B]" />
                  </div>

                  <h3 className="mt-4 font-heading text-xl font-extrabold leading-snug tracking-tight text-[#111827]">
                    How can we help your project today?
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5A6558]">
                    Ask anything about sprinklers, drip networks, division
                    solutions, or connect with our Erode &amp; Coimbatore teams.
                  </p>

                  {/* 2x2 Quick Action Starter Cards */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    {starterCards.map((card) => {
                      const Icon = card.icon;
                      return (
                        <button
                          key={card.title}
                          type="button"
                          onClick={() => sendMessage(card.prompt)}
                          className="group flex flex-col items-start rounded-2xl border border-[#E5E8E0] bg-[#FAFBF9] p-3.5 text-left transition-all hover:border-[#354E33] hover:bg-white hover:shadow-sm"
                        >
                          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-[#354E33] shadow-2xs ring-1 ring-[#ECE8DA] transition-colors group-hover:bg-[#354E33] group-hover:text-[#ECC95B]">
                            <Icon className="h-4 w-4" strokeWidth={1.75} />
                          </span>
                          <p className="mt-2.5 font-heading text-xs font-bold text-[#1D2D1B]">
                            {card.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#5A6558]">
                            {card.subtitle}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Follow-Up Pills */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {quickFollowUps.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => sendMessage(chip)}
                      className="rounded-full border border-[#E5E8E0] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#2F462F] transition-colors hover:border-[#354E33] hover:bg-[#FAF8F2]"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Active Conversation Stream */
              <div className="space-y-4">
                {messages.map((msg) => {
                  const isUser = msg.sender === "user";
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        isUser ? "items-end" : "items-start"
                      }`}
                    >
                      {isUser ? (
                        <div className="max-w-[84%] rounded-2xl rounded-br-xs bg-[#2F462F] px-4 py-2.5 text-xs font-medium leading-relaxed text-white shadow-2xs">
                          {msg.text}
                        </div>
                      ) : (
                        <div className="flex w-full items-start gap-2.5">
                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EFF6F0] text-[#354E33] ring-1 ring-[#DCE1D6]">
                            <Sparkles className="h-3.5 w-3.5" />
                          </span>

                          <div className="min-w-0 flex-1 space-y-2">
                            <div className="rounded-2xl rounded-tl-xs border border-[#E7EBE3] bg-[#F7F8F5] px-4 py-3 text-xs leading-relaxed text-[#1D2D1B]">
                              {msg.text}
                            </div>

                            {msg.links && msg.links.length > 0 && (
                              <div className="overflow-hidden rounded-xl border border-[#E5E8E0] bg-white divide-y divide-[#F1F3EE]">
                                {msg.links.map((link) =>
                                  link.external ? (
                                    <a
                                      key={link.label}
                                      href={link.href}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-[#166534] transition-colors hover:bg-[#EFF6F0]"
                                    >
                                      <span>{link.label}</span>
                                      <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                                    </a>
                                  ) : (
                                    <Link
                                      key={link.label}
                                      href={link.href}
                                      onClick={() => setIsOpen(false)}
                                      className="flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-[#2F462F] transition-colors hover:bg-[#FAF8F2]"
                                    >
                                      <span>{link.label}</span>
                                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#637D3B]" />
                                    </Link>
                                  )
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
                <div ref={endRef} />
              </div>
            )}
          </div>

          {/* Sleek Pill Input Composer Bar */}
          <div className="border-t border-[#EFECE2] bg-white px-4 pb-3 pt-3">
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 rounded-2xl border border-[#DCE1D6] bg-[#FAFBF9] p-1.5 pl-4 transition-all focus-within:border-[#354E33] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#354E33]/15"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 bg-transparent text-xs text-[#111827] placeholder:text-[#7A8478] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#2F462F] text-white transition-colors hover:bg-[#1D3520] disabled:bg-[#D1D5DB] disabled:text-white"
              >
                <ArrowUp className="h-4 w-4" strokeWidth={2.2} />
              </button>
            </form>
            <p className="mt-2 text-center text-[10px] font-medium text-[#8B9687]">
              Design Irrigation Assistant &bull; Erode &amp; Coimbatore
            </p>
          </div>
        </div>
      )}

      {/* Sleek Corporate Launcher Pill / Circular Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-label={
          isOpen
            ? "Close Design Irrigation Assistant"
            : "Open Design Irrigation Assistant"
        }
        aria-expanded={isOpen}
        className="group flex items-center gap-2.5 focus:outline-none"
      >
        <span className="pointer-events-none hidden rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-xs font-bold text-[#111827] opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100 sm:inline-block">
          {isOpen ? "Minimize Chat" : "Ask Design Irrigation"}
        </span>
        <span className="relative flex h-13 w-13 items-center justify-center rounded-full bg-[#111827] text-white shadow-[0_12px_30px_rgba(15,23,42,0.28)] ring-2 ring-[#ECC95B]/90 transition-all duration-200 group-hover:scale-105 group-hover:bg-[#2F462F] sm:h-14 sm:w-14">
          {isOpen ? (
            <X className="h-5 w-5" strokeWidth={2.2} />
          ) : (
            <>
              <MessageSquareText className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2} />
              <Sparkles className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 text-[#ECC95B]" />
            </>
          )}
        </span>
      </button>
    </div>
  );
}
