"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Globe,
  ChevronRight,
  LayoutGrid,
  Leaf,
  Handshake,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { siteConfig } from "@/config/site";
import { productCategories } from "@/data/products";
import { solutions } from "@/data/solutions";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmed)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }
    setStatus("success");
    setFeedback("Thank you for subscribing to Design Irrigation updates.");
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#E2EBE2] bg-gradient-to-b from-[#EFF8FC] via-white to-[#F5F8F5] text-[#1F2937]">
      {/* Right-side sunlit irrigation backdrop blending smoothly into white */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] lg:block">
        <Image
          src="/images/hero-irrigation.jpg"
          alt=""
          fill
          sizes="46vw"
          className="object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/92 via-35% to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#EFF8FC]/90 via-transparent to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {/* Column 1: Logo + Tagline + Compact Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <BrandLogo showTagline />
            <p className="text-xs font-semibold tracking-wide text-[#4B5563]">
              Smart Irrigation &bull; Sustainable Future
            </p>

            <div className="max-w-xs rounded-2xl border border-[#DCE7DD] bg-white/90 p-4 shadow-xs backdrop-blur-xs">
              <p className="font-heading text-xs font-bold text-[#14532D]">
                Newsletter Updates
              </p>
              <form onSubmit={handleSubscribe} className="mt-2.5 flex gap-1.5">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="you@company.com"
                  className="min-w-0 flex-1 rounded-full border border-[#D4E2D6] bg-[#FAFDF9] px-3 py-1.5 text-xs text-[#111827] placeholder:text-gray-400 focus:border-[#22A447] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#1B7F37] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#14532D] transition-colors"
                >
                  Join
                  <ArrowRight className="ml-1 h-3 w-3" />
                </button>
              </form>
              {status === "error" && (
                <p className="mt-1.5 text-[11px] text-red-600">{feedback}</p>
              )}
              {status === "success" && (
                <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-[#1B7F37]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  {feedback}
                </p>
              )}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 lg:border-l lg:border-[#D4E2D6]/80 lg:pl-5">
            <h3 className="flex items-center gap-2 font-heading text-sm font-bold text-[#111827]">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#EAF7ED] text-[#1B7F37]">
                <LayoutGrid className="h-3.5 w-3.5" />
              </span>
              <span>Quick Links</span>
            </h3>
            <ul className="mt-4 space-y-2 text-xs font-medium text-[#374151]">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 hover:text-[#1B7F37] transition-colors"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-[#22A447]" />
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 hover:text-[#1B7F37] transition-colors"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-[#22A447]" />
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 hover:text-[#1B7F37] transition-colors"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-[#22A447]" />
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-1.5 hover:text-[#1B7F37] transition-colors"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-[#22A447]" />
                  Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 hover:text-[#1B7F37] transition-colors"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-[#22A447]" />
                  Our Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/faqs"
                  className="inline-flex items-center gap-1.5 hover:text-[#1B7F37] transition-colors"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-[#22A447]" />
                  FAQ&rsquo;s
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 hover:text-[#1B7F37] transition-colors"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-[#22A447]" />
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Products */}
          <div className="lg:col-span-2 lg:border-l lg:border-[#D4E2D6]/80 lg:pl-5">
            <h3 className="flex items-center gap-2 font-heading text-sm font-bold text-[#111827]">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#EAF7ED] text-[#1B7F37]">
                <Leaf className="h-3.5 w-3.5" />
              </span>
              <span>Our Products</span>
            </h3>
            <ul className="mt-4 space-y-2 text-xs font-medium text-[#374151]">
              {productCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#1B7F37] transition-colors"
                  >
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#22A447]" />
                    <span className="truncate">{cat.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Our Solutions */}
          <div className="lg:col-span-2 lg:border-l lg:border-[#D4E2D6]/80 lg:pl-5">
            <h3 className="flex items-center gap-2 font-heading text-sm font-bold text-[#111827]">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#EAF7ED] text-[#1B7F37]">
                <Handshake className="h-3.5 w-3.5" />
              </span>
              <span>Our Solutions</span>
            </h3>
            <ul className="mt-4 space-y-2 text-xs font-medium text-[#374151]">
              {solutions.map((sol) => (
                <li key={sol.slug}>
                  <Link
                    href={`/solutions#${sol.slug}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#1B7F37] transition-colors"
                  >
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#22A447]" />
                    <span className="truncate">{sol.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact Us */}
          <div className="lg:col-span-3 lg:border-l lg:border-[#D4E2D6]/80 lg:pl-5">
            <div className="rounded-2xl bg-white/85 p-4 backdrop-blur-xs lg:bg-white/90 lg:shadow-xs">
              <h3 className="flex items-center gap-2 font-heading text-sm font-bold text-[#111827]">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1B7F37] text-white">
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                <span>Contact Us</span>
              </h3>

              <ul className="mt-4 space-y-3 text-xs text-[#374151]">
                <li className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1B7F37] text-white">
                    <Phone className="h-3 w-3" />
                  </span>
                  <div className="flex flex-wrap gap-x-2 font-semibold text-[#111827]">
                    <a
                      href="tel:+919688766107"
                      className="hover:text-[#1B7F37]"
                    >
                      +91 96887 66107
                    </a>
                    <span className="text-gray-300">/</span>
                    <a
                      href="tel:+918870574907"
                      className="hover:text-[#1B7F37]"
                    >
                      88705 74907
                    </a>
                  </div>
                </li>

                <li className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1B7F37] text-white">
                    <Mail className="h-3 w-3" />
                  </span>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="truncate font-medium hover:text-[#1B7F37]"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>

                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1B7F37] text-white">
                    <MapPin className="h-3 w-3" />
                  </span>
                  <span className="leading-relaxed">
                    {siteConfig.contact.headOffice.address}
                  </span>
                </li>
              </ul>

              {/* Circular Dark Green Social Icons */}
              <div className="mt-4 flex items-center gap-2.5 pt-2">
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Design Irrigation on LinkedIn"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#14532D] text-white hover:bg-[#22A447] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                </a>
                <a
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Design Irrigation on YouTube"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#14532D] text-white hover:bg-[#22A447] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Design Irrigation on Instagram"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#14532D] text-white hover:bg-[#22A447] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                  </svg>
                </a>
                <a
                  href={siteConfig.social.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Design Irrigation Web Updates"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#14532D] text-white hover:bg-[#22A447] transition-colors"
                >
                  <Globe className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Flowing Green Wave Top Edge into Deep Forest Green Bottom Bar */}
      <div className="relative z-10">
        <svg
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block h-10 w-full sm:h-12"
        >
          <path
            d="M0,18 C360,56 960,-8 1440,32 L1440,56 L0,56 Z"
            fill="#22A447"
            fillOpacity="0.85"
          />
          <path
            d="M0,26 C390,62 990,2 1440,38 L1440,56 L0,56 Z"
            fill="#14532D"
          />
        </svg>

        <div className="bg-[#14532D] text-emerald-50">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-4 text-xs sm:px-6 lg:flex-row lg:px-8">
            <p className="text-emerald-100/90">
              &copy; {new Date().getFullYear()} {siteConfig.legalName}. All
              Rights Reserved.
            </p>

            <div className="hidden items-center gap-3 text-sm font-medium text-white xl:flex">
              <span className="h-[1px] w-16 bg-white/30" />
              <span>
                Together for a{" "}
                <strong className="font-bold text-[#4ADE80]">Greener</strong>{" "}
                Tomorrow
              </span>
              <span className="h-[1px] w-16 bg-white/30" />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 text-emerald-100/90">
              <Link
                href="/privacy-policy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms and Conditions
              </Link>
              <Link href="/faqs" className="hover:text-white transition-colors">
                FAQ&rsquo;s
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
