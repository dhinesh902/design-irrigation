import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  Eye,
  ShieldCheck,
  Award,
  Target,
  Sparkles,
  Users,
  Globe,
  Droplets,
  Sprout,
  Wrench,
  Cpu,
  CloudRain,
  Waves,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  Building2,
} from "lucide-react";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Established in 2014 by Mr. Gopal, Design Irrigation delivers premium drip irrigation materials, smart irrigation technology, consultancy, and turnkey water systems.",
};

const objectives = [
  {
    number: "01",
    tag: "Water, Manpower & Machinery",
    title: "Smart Greenscape Efficiency",
    description:
      "To ensure efficient usage of water, manpower, and machinery towards establishing and maintaining the greenscape of the land using smart irrigation technology.",
    metric: "Smart",
    metricLabel: "Irrigation Technology",
    image: "/images/smart-irrigation.jpg",
    href: "/solutions#smart-irrigation-systems",
  },
  {
    number: "02",
    tag: "Quality & Service Excellence",
    title: "Maximum Customer Value",
    description:
      "To ensure maximum value addition to the customers through prompt design, dependable drip materials, and precision field execution.",
    metric: "100%",
    metricLabel: "Client-Focused Delivery",
    image: "/images/solutions/water-management.jpg",
    href: "/contact",
  },
];

const services = [
  {
    icon: Droplets,
    title: "Turf & Golf Sprinkler Systems",
    description:
      "Design, supply & installation of automated and manual pop-up turf and golf sprinkler irrigation for lawns and sports fields.",
    image: "/images/industries/golf.jpg",
  },
  {
    icon: Sprout,
    title: "Agri, Horticulture & Plantation Drip",
    description:
      "Design, supply & installation of drip and sprinkler irrigation systems for agriculture, horticulture, and plantation crops.",
    image: "/images/solutions/drip.jpg",
  },
  {
    icon: Wrench,
    title: "Installation & Maintenance Contracts",
    description:
      "Complete irrigation system installation and structured maintenance contracts for lasting field reliability.",
    image: "/images/solutions/sprinkler.jpg",
  },
  {
    icon: MessageSquare,
    title: "Irrigation Consultancy",
    description:
      "Expert technical consultancy tailored for all types of agricultural, commercial, and landscape irrigation requirements.",
    image: "/images/resource-guide.jpg",
  },
  {
    icon: Waves,
    title: "Fountain Systems & Water Features",
    description:
      "Supply and installation of architectural fountain systems and custom landscape water features.",
    image: "/images/industries/commercial.jpg",
  },
  {
    icon: CloudRain,
    title: "Rainwater Harvesting Techniques",
    description:
      "Practical rainwater harvesting techniques engineered to capture and conserve site water sustainably.",
    image: "/images/solutions/water-management.jpg",
  },
  {
    icon: Building2,
    title: "Water Feature Design (Electro-Mechanical)",
    description:
      "End-to-end electro-mechanical water feature engineering, hydraulics, and precision site execution.",
    image: "/images/industries/residential.jpg",
  },
  {
    icon: Waves,
    title: "Swimming Pool Design (Electro-Mechanical)",
    description:
      "Comprehensive electro-mechanical swimming pool design, filtration hydraulics, and turnkey execution.",
    image: "/images/solutions/landscape.jpg",
  },
  {
    icon: Cpu,
    title: "Smart Irrigation Technology",
    description:
      "Integrating smart irrigation technology and intelligent irrigation products for automated water savings.",
    image: "/images/solutions/smart-systems.jpg",
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    quote:
      "Honesty, Trust, openness, fairness, and ethics in everything we do.",
  },
  {
    icon: Sparkles,
    title: "Excellence",
    quote:
      "Continuous improvement of our people and systems to deliver quality performance.",
  },
  {
    icon: Target,
    title: "Achievement",
    quote:
      "Taking pride and responsibility for attaining personal and professional goals.",
  },
  {
    icon: Award,
    title: "Recognition",
    quote: "Giving and receiving appreciation for one’s contribution.",
  },
  {
    icon: Users,
    title: "Team Spirit",
    quote: "Belief in the power of ‘one team, one heart’.",
  },
  {
    icon: Globe,
    title: "Contribution to Society",
    quote: "Save Water, save the planet.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Split Curved Hero Banner inspired by modern landscape editorial layout */}
      <section className="relative overflow-hidden bg-[#14532D] text-white">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-12">
          {/* Left Forest Green Editorial Column */}
          <div className="relative z-20 flex flex-col justify-between px-6 py-16 sm:px-10 sm:py-20 lg:col-span-6 lg:py-24 lg:pl-16 xl:pl-24">
            {/* Subtle botanical line-art accent */}
            <svg
              viewBox="0 0 180 180"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -left-8 top-6 h-40 w-40 text-white/10"
            >
              <path
                d="M20 140C40 80 85 45 150 30C130 95 90 130 20 140Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M20 140C65 100 105 70 150 30"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>

            <div className="relative max-w-xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-100">
                <span className="h-1.5 w-1.5 rounded-full bg-[#22A447]" />
                Established 2014 • Pioneer in Irrigation
              </p>

              <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] leading-[1.08]">
                Shaping Smarter Irrigation &amp; Living Greenscapes
              </h1>

              <p className="mt-5 text-base leading-relaxed text-emerald-50/90 sm:text-lg">
                Led by Proprietor <strong>Mr. Gopal</strong> with{" "}
                <strong>11 years of Agri engineering experience</strong>, Design
                Irrigation delivers premium Drip Irrigation Materials, counter
                sales, and turnkey field execution built for economy, speed, and
                LEED-aligned beautification.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-3 rounded-full bg-[#22A447] py-2.5 pl-6 pr-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#1c8e3c]"
                >
                  <span>Explore Our Services</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#14532D]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#14532D] transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Bottom step bar */}
            <div className="relative mt-12 flex items-center gap-3 text-xs font-semibold tracking-wider text-emerald-100/80">
              <span>2014</span>
              <span className="h-[2px] w-14 bg-[#22A447]" />
              <span>11+ YRS EXPERIENCE</span>
            </div>
          </div>

          {/* Right Natural Photography Column with S-Curve Divider */}
          <div className="relative min-h-[340px] sm:min-h-[420px] lg:col-span-6 lg:min-h-[560px]">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrmi5n_6ScXVqLfSHAzIaZ-37jg1SY9E7f3_JDKYaVrg&s=10"
              alt="Precision agricultural and landscape irrigation in action"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover w-full h-full"
            />

            {/* Organic S-Curve SVG edge on desktop */}
            <svg
              viewBox="0 0 120 600"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1 z-10 hidden h-full w-24 lg:block"
            >
              <path
                d="M0,0 L72,0 C115,140 15,240 55,390 C82,495 105,550 85,600 L0,600 Z"
                fill="#14532D"
              />
              <path
                d="M72,0 C115,140 15,240 55,390 C82,495 105,550 85,600"
                fill="none"
                stroke="#22A447"
                strokeWidth="6"
              />
            </svg>

            {/* Circular Stat Medallion */}
            <div className="absolute bottom-6 right-6 z-20 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white text-center shadow-xl ring-4 ring-white/40 sm:h-32 sm:w-32">
              <span className="font-heading text-2xl font-extrabold text-[#14532D] sm:text-3xl">
                11+
              </span>
              <span className="mt-0.5 px-2 text-[10px] font-semibold uppercase tracking-wider text-[#4B5563]">
                Years Agri Engg.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial About Us & Overlapping Metrics Card */}
      <section className="bg-[#F5F8F5] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Portrait / Field Image */}
            <div className="lg:col-span-5">
              <div className="relative h-80 sm:h-[420px] w-full overflow-hidden rounded-2xl border border-[#E2EBE2] bg-white shadow-sm">
                <img
                  src="https://img.magnific.com/premium-photo/modern-solarpowered-irrigation-system-providing-water-crops-afternoon-sun_1087221-2037.jpg?semt=ais_hybrid&w=740&q=80"
                  alt="Design Irrigation team and field engineering"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover h-full w-full"
                />
              </div>
            </div>

            {/* Right Story Content */}
            <div className="lg:col-span-7 space-y-5">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#168AAD]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#22A447]" />
                About Us
              </p>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-[#14532D] sm:text-4xl">
                Pioneers in Drip Irrigation Materials &amp; Turnkey Field Work
              </h2>
              <p className="text-base leading-relaxed text-[#4B5563]">
                Established in the year{" "}
                <strong className="text-[#14532D]">2014</strong>,{" "}
                <strong className="text-[#14532D]">Design Irrigation</strong> is
                a pioneer in the field of irrigation. The Proprietor of the
                company, <strong className="text-[#14532D]">Mr. Gopal</strong>,
                has bestowed his{" "}
                <strong className="text-[#14532D]">
                  11 years experience in Agri engineering
                </strong>{" "}
                for the success of the company.
              </p>
              <p className="text-base leading-relaxed text-[#4B5563]">
                With the support of experienced staff and robust infrastructure,
                we have carved a niche in providing premium quality{" "}
                <strong className="text-[#14532D]">
                  Drip Irrigation Materials
                </strong>{" "}
                to the clients. We are also doing counter sale and installation
                work in the field based on customer requirement.
              </p>
            </div>
          </div>

          {/* Overlapping White Metrics & Capabilities Card */}
          <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E2EBE2] bg-white shadow-sm lg:grid-cols-12">
            <div className="p-7 sm:p-10 lg:col-span-7 flex flex-col justify-between">
              {/* 3 Stat Metrics Row */}
              <div className="grid grid-cols-3 gap-4 border-b border-[#E2EBE2] pb-7">
                <div>
                  <p className="font-heading text-3xl font-extrabold text-[#14532D] sm:text-4xl">
                    2014
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#4B5563]">
                    Year Established
                  </p>
                </div>
                <div>
                  <p className="font-heading text-3xl font-extrabold text-[#22A447] sm:text-4xl">
                    11+
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#4B5563]">
                    Years Agri Engineering
                  </p>
                </div>
                <div>
                  <p className="font-heading text-3xl font-extrabold text-[#168AAD] sm:text-4xl">
                    LEED
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#4B5563]">
                    Norms &amp; Standards
                  </p>
                </div>
              </div>

              {/* Firm Modality Highlights */}
              <div className="mt-7 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#22A447]" />
                  <p className="text-sm leading-relaxed text-[#1F2937]">
                    The Firm is capable to assure prompt design services and
                    execution of works well conversant with modern technology in
                    the field—ideal to assert economy, speed and beautification,
                    and LEED norms to fit the needs and preferences of aspirant
                    customers.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#168AAD]" />
                  <p className="text-sm leading-relaxed text-[#1F2937]">
                    The firm enjoys its vested formulation and planning
                    modalities of optimum economy, workmanship, and finishing apt
                    to beautification as well as utilization.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Inset Accent Photo */}
            <div className="relative min-h-[260px] lg:col-span-5">
              <Image
                src="/images/solutions/drip.jpg"
                alt="Precision drip irrigation installation and craftsmanship"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Nature of Service — Tall Photo Cards with Floating White Inset Cards */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#168AAD]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22A447]" />
              Nature of Service
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#14532D] sm:text-4xl">
              Custom Irrigation &amp; Water Engineering for Every Space
            </h2>
            <p className="mt-3 text-base text-[#4B5563]">
              From counter supply of drip irrigation materials to automated turf,
              plantation systems, rainwater harvesting, fountains, and pools.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="group relative h-[370px] overflow-hidden rounded-2xl border border-[#E2EBE2] bg-[#F5F8F5] shadow-sm"
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                  {/* Floating White Inset Card */}
                  <div className="absolute inset-x-3.5 bottom-3.5 rounded-xl bg-white p-5 shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F8F5] text-[#14532D] transition-colors group-hover:bg-[#22A447] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-heading text-base font-bold text-[#14532D]">
                          {service.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Objective, Vision & Mission — Editorial Showcase Cards */}
      <section className="border-t border-[#E2EBE2] bg-[#F5F8F5] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#168AAD]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#22A447]" />
                Our Objective &amp; Direction
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#14532D] sm:text-4xl">
                Purpose-Driven Irrigation &amp; Value Creation
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#14532D] hover:text-[#22A447] transition-colors"
            >
              Discuss Your Project
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#22A447] text-white">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>

          {/* 2 Objective Photo-Top Showcase Cards */}
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {objectives.map((obj) => (
              <div
                key={obj.number}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2EBE2] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative h-60 w-full overflow-hidden">
                  <Image
                    src={obj.image}
                    alt={obj.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#168AAD]">
                      Objective {obj.number} • {obj.tag}
                    </p>
                    <h3 className="mt-2 font-heading text-xl font-bold text-[#14532D]">
                      {obj.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                      {obj.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E2EBE2] pt-5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-heading text-2xl font-extrabold text-[#14532D]">
                        {obj.metric}
                      </span>
                      <span className="text-xs font-medium text-[#4B5563]">
                        {obj.metricLabel}
                      </span>
                    </div>
                    <Link
                      href={obj.href}
                      aria-label={obj.title}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#22A447] text-white transition-colors hover:bg-[#14532D]"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Vision & Mission Executive Cards */}
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl bg-[#14532D] p-8 sm:p-10 text-white shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#168AAD] text-white">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-heading text-2xl font-bold">
                Our Vision
              </h3>
              <p className="mt-3 text-lg leading-relaxed text-emerald-50/95">
                &ldquo;To be recognized as a dynamic, most dependable, and most
                innovative irrigation service provider in the region.&rdquo;
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2EBE2] bg-white p-8 sm:p-10 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#22A447] text-white">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-heading text-2xl font-bold text-[#14532D]">
                Our Mission
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
                &ldquo;We develop, manufacture, and market drip/micro irrigation
                products. We are dedicated to providing exceptional services to
                our customers, and unique products of lasting values that best
                meet the irrigation needs by providing water where it requires
                the most.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values — Editorial Split & Architectural Numbered Grid */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Editorial Anchor Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#168AAD]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22A447]" />
                  Our Values
                </p>
                <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#14532D] sm:text-4xl leading-[1.15]">
                  The Delivery of Exceptional Service Is Driven by Our Values
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
                  Every hydraulic design, counter interaction, and field
                  installation at Design Irrigation reflects six foundational
                  principles shared across our entire team.
                </p>
              </div>

              {/* Featured Water Stewardship Anchor Card */}
              <div className="relative overflow-hidden rounded-2xl bg-[#14532D] p-7 text-white shadow-lg">
                <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-[#22A447]/20" />
                <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#168AAD]/20" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-100">
                      <Droplets className="h-3.5 w-3.5 text-[#38BDF8]" />
                      Our Guiding Ethos
                    </span>
                    <span className="font-heading text-xs font-bold tracking-widest text-emerald-200/80">
                      06 PILLARS
                    </span>
                  </div>
                  <p className="mt-5 font-heading text-2xl font-bold tracking-tight text-white">
                    &ldquo;Save Water, save the planet.&rdquo;
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-emerald-100/85">
                    Anchored in Mr. Gopal&rsquo;s 11 years of Agri engineering
                    leadership and carried forward by every member of our team
                    since 2014.
                  </p>
                </div>
              </div>
            </div>

            {/* Right 2-Column Numbered Value Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {values.map((val, index) => {
                const Icon = val.icon;
                const num = String(index + 1).padStart(2, "0");
                const isSociety = val.title === "Contribution to Society";

                return (
                  <div
                    key={val.title}
                    className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${isSociety
                      ? "border-[#168AAD]/30 bg-[#F5F8F5]"
                      : "border-[#E2EBE2] bg-white hover:border-[#22A447]/60"
                      }`}
                  >
                    {/* Top accent bar */}
                    <div
                      className={`absolute inset-x-0 top-0 h-1 transition-colors ${isSociety
                        ? "bg-[#168AAD]"
                        : "bg-[#E2EBE2] group-hover:bg-[#22A447]"
                        }`}
                    />

                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${isSociety
                            ? "bg-[#168AAD] text-white"
                            : "bg-[#F5F8F5] text-[#14532D] group-hover:bg-[#22A447] group-hover:text-white"
                            }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-heading text-2xl font-extrabold tracking-tight text-[#E2EBE2] transition-colors group-hover:text-[#22A447]/40">
                          {num}
                        </span>
                      </div>

                      <h3 className="mt-5 font-heading text-lg font-bold text-[#14532D]">
                        {val.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                        &ldquo;{val.quote}&rdquo;
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
