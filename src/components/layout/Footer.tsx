"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin, CheckCircle2, Globe } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { siteConfig } from "@/config/site";
import { solutions } from "@/data/solutions";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [feedback, setFeedback] = useState("");

  const highlightedSolutions = solutions.slice(0, 2);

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
    <footer className="relative overflow-hidden bg-[#26619C] text-white">
      {/* Subtle Background Field Texture */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/about-engineering.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-10"
        />
      </div>

      {/* Main 4-Column Footer Body */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand Logo + Intro + Contact Info */}
          <div className="lg:col-span-3">
            <BrandLogo variant="light" />

            <p className="mt-5 text-sm leading-relaxed text-white/75">
              We are always available to resolve your queries about Drip
              Irrigation, Sprinklers, Smart Automation, and Turnkey Projects.
            </p>

            <div className="my-5 border-t border-white/15" />

            <ul className="space-y-3 text-xs sm:text-sm text-white/90">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#CBE3F2]" />
                <div className="flex flex-wrap gap-x-1.5 font-medium">
                  <a
                    href="tel:+919688766107"
                    className="hover:text-[#CBE3F2] transition-colors"
                  >
                    +91 96887 66107
                  </a>
                  <span className="text-white/40">/</span>
                  <a
                    href="tel:+918870574907"
                    className="hover:text-[#CBE3F2] transition-colors"
                  >
                    88705 74907
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#CBE3F2]" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="truncate font-medium hover:text-[#CBE3F2] transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#CBE3F2]" />
                <span className="leading-relaxed text-white/85">
                  {siteConfig.contact.headOffice.address}
                </span>
              </li>
            </ul>
          </div>

          {/* Column 2: Solutions Highlights with Circular Thumbnails */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-base font-bold text-white">
              Solutions
            </h3>

            <div className="mt-6 space-y-6">
              {highlightedSolutions.map((sol) => (
                <Link
                  key={sol.slug}
                  href={`/solutions#${sol.slug}`}
                  className="group flex items-start gap-4"
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-white/15">
                    <Image
                      src={sol.heroImage}
                      alt={sol.title}
                      fill
                      sizes="48px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#CBE3F2]">
                      {sol.highlightTag}
                    </p>
                    <p className="mt-1 font-heading text-sm font-bold leading-snug text-white transition-colors group-hover:text-[#CBE3F2]">
                      {sol.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-6 flex justify-end pr-4">
              <Link
                href="/solutions"
                className="text-xs font-medium text-white/75 hover:text-[#CBE3F2] transition-colors"
              >
                More Solutions
              </Link>
            </div>
          </div>

          {/* Column 3: Explore Navigation */}
          <div className="lg:col-span-3 lg:pl-6">
            <h3 className="font-heading text-base font-bold text-white">
              Explore
            </h3>

            <ul className="mt-6 space-y-2.5 text-sm text-white/75">
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#CBE3F2] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-[#CBE3F2] transition-colors"
                >
                  Our Products
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions"
                  className="hover:text-[#CBE3F2] transition-colors"
                >
                  Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-[#CBE3F2] transition-colors"
                >
                  Our Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-[#CBE3F2] transition-colors"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/faqs"
                  className="hover:text-[#CBE3F2] transition-colors"
                >
                  FAQ&rsquo;s
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-[#CBE3F2] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-[#CBE3F2] transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#CBE3F2] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Sign Up Pill Input + GO Circular Button */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-base font-bold text-white">
              Sign Up
            </h3>

            <p className="mt-6 text-sm leading-relaxed text-white/75">
              Sign up for new product notification from us
            </p>

            <form onSubmit={handleSubscribe} className="mt-6 max-w-xs">
              <div className="flex items-center rounded-full bg-white p-1.5 pl-5 shadow-md">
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
                  placeholder="email address"
                  className="min-w-0 flex-1 bg-transparent text-xs text-[#0F172A] placeholder:text-gray-400 focus:outline-none sm:text-sm"
                />
                <button
                  type="submit"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#26619C] text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#0076B6] hover:text-white"
                >
                  GO
                </button>
              </div>

              {status === "error" && (
                <p className="mt-2 text-xs text-[#CBE3F2]">{feedback}</p>
              )}
              {status === "success" && (
                <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#CBE3F2]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  {feedback}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Sage-Green Copyright & Social Bar matching Reference Image 2 */}
      <div className="relative z-10 bg-[#0076B6]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-4 text-xs text-white/95 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-center sm:text-left">
            &copy; Copyright {new Date().getFullYear()} by{" "}
            {siteConfig.legalName}. All Rights Reserved.
          </p>

          <div className="flex items-center gap-4 pr-0 sm:pr-14 lg:pr-20">
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Design Irrigation on LinkedIn"
              className="text-white/90 hover:text-[#CBE3F2] transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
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
              className="text-white/90 hover:text-[#CBE3F2] transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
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
              className="text-white/90 hover:text-[#CBE3F2] transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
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
              className="text-white/90 hover:text-[#CBE3F2] transition-colors"
            >
              <Globe className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
