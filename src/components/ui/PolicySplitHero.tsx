import Link from "next/link";
import {
  ChevronRight,
  ShieldCheck,
  Scale,
  HelpCircle,
  Mail,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";

interface PolicySplitHeroProps {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  activeTab: "privacy" | "terms" | "faqs";
}

export function PolicySplitHero({
  eyebrow,
  titlePrefix,
  titleAccent,
  description,
  activeTab,
}: PolicySplitHeroProps) {
  const tabs = [
    {
      id: "privacy",
      label: "Privacy Policy",
      href: "/privacy-policy",
      icon: ShieldCheck,
    },
    {
      id: "terms",
      label: "Terms & Conditions",
      href: "/terms",
      icon: Scale,
    },
    {
      id: "faqs",
      label: "FAQ's",
      href: "/faqs",
      icon: HelpCircle,
    },
  ] as const;

  const ActiveIcon =
    activeTab === "privacy"
      ? ShieldCheck
      : activeTab === "terms"
      ? Scale
      : HelpCircle;

  return (
    <section className="relative overflow-hidden bg-[#14532D] pt-12 text-white sm:pt-16">
      {/* Subtle architectural geometric accents */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#22A447]/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-[#168AAD]/25 blur-3xl" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-emerald-100/75"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-emerald-200/50" />
          <span>Policies</span>
          <ChevronRight className="h-3.5 w-3.5 text-emerald-200/50" />
          <span className="font-semibold text-white">
            {tabs.find((t) => t.id === activeTab)?.label}
          </span>
        </nav>

        {/* Main 2-Column Hero Grid */}
        <div className="grid grid-cols-1 items-end gap-8 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#4ADE80] backdrop-blur-sm">
              <ActiveIcon className="h-3.5 w-3.5" />
              <span>{eyebrow}</span>
            </div>

            <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.08]">
              {titlePrefix}{" "}
              <span className="text-[#4ADE80]">{titleAccent}</span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-emerald-50/90 sm:text-lg">
              {description}
            </p>
          </div>

          {/* Right Glass Summary Card */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#4ADE80]">
                Official Policy Desk
              </p>
              <p className="mt-1.5 text-sm font-semibold text-white">
                Design Irrigation • Est. 2014
              </p>
              <p className="mt-1 text-xs leading-relaxed text-emerald-100/80">
                Clear service guidelines, customer data protection, and
                practical irrigation guidance.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-xs">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-1.5 font-medium text-emerald-100 hover:text-white transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[#4ADE80]" />
                  {siteConfig.contact.email}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 font-semibold text-[#4ADE80] hover:text-white transition-colors"
                >
                  Enquire
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Flush Architectural Policy Tab Dock */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={`relative inline-flex items-center gap-2 rounded-t-xl px-5 py-3.5 text-xs font-bold transition-all sm:text-sm ${
                  isActive
                    ? "bg-[#F5F8F5] text-[#14532D] shadow-sm"
                    : "bg-white/10 text-emerald-100 hover:bg-white/20 hover:text-white"
                }`}
              >
                {isActive && (
                  <span className="absolute inset-x-0 top-0 h-1 rounded-t-xl bg-[#22A447]" />
                )}
                <Icon
                  className={`h-4 w-4 ${
                    isActive ? "text-[#22A447]" : "text-emerald-200"
                  }`}
                />
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
