import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Target,
  Sparkles,
  Users,
  Globe,
  Sprout,
  ArrowRight,
} from "lucide-react";
import { CtaBanner } from "@/components/home/CtaBanner";
import { ServiceShowcaseGrid } from "@/components/about/ServiceShowcaseGrid";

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
      {/* Split Curved Hero Banner */}
      <section className="relative overflow-hidden bg-[#2F462F] text-white">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-12">
          {/* Left Olive Editorial Column */}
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
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#ECC95B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ECC95B]" />
                Established 2014 • Pioneer in Irrigation
              </p>

              <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] leading-[1.08]">
                Shaping Smarter Irrigation &amp; Living Greenscapes
              </h1>

              <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
                Led by Proprietor <strong>Mr. Gopal</strong> with{" "}
                <strong>11 years of Agri engineering experience</strong>, Design
                Irrigation delivers premium Drip Irrigation Materials, counter
                sales, and turnkey field execution built for economy, speed, and
                LEED-aligned beautification.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-3 rounded-full bg-[#ECC95B] py-2.5 pl-6 pr-2.5 text-sm font-bold text-[#1D2D1B] shadow-lg transition-all hover:bg-[#F5D673]"
                >
                  <span>Explore Our Services</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2F462F] text-[#ECC95B]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#2F462F] transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Bottom step bar */}
            <div className="relative mt-12 flex items-center gap-3 text-xs font-semibold tracking-wider text-white/80">
              <span>2014</span>
              <span className="h-[2px] w-14 bg-[#ECC95B]" />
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
                fill="#2F462F"
              />
              <path
                d="M72,0 C115,140 15,240 55,390 C82,495 105,550 85,600"
                fill="none"
                stroke="#ECC95B"
                strokeWidth="6"
              />
            </svg>

            {/* Circular Stat Medallion */}
            <div className="absolute bottom-6 right-6 z-20 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white text-center shadow-xl ring-4 ring-white/40 sm:h-32 sm:w-32">
              <span className="font-heading text-2xl font-extrabold text-[#2F462F] sm:text-3xl">
                11+
              </span>
              <span className="mt-0.5 px-2 text-[10px] font-semibold uppercase tracking-wider text-[#5A6558]">
                Years Agri Engg.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Pioneers in Drip Irrigation Materials & Turnkey Field Work */}
      <section className="bg-[#FAF8F2] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            {/* Left Square Photo with Offset Olive-Gold Corner Accents */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute -right-4 -top-4 h-36 w-52 rounded-xl bg-[#2F462F] sm:h-44 sm:w-64"
                />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-4 -left-4 h-36 w-52 rounded-xl bg-[#D6B13A] sm:h-44 sm:w-64"
                />
                <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-white shadow-xl">
                  <Image
                    src="/images/about-engineering.jpg"
                    alt="Design Irrigation agricultural field and precision irrigation network"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Centered Botanical Emblem, Title & Story */}
            <div className="lg:col-span-7">
              <div className="mx-auto max-w-xl text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center text-[#2F462F]">
                  <Sprout className="h-9 w-9" strokeWidth={1.6} />
                </div>

                <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#1D2D1B] sm:text-4xl lg:text-[2.6rem] leading-[1.15]">
                  Pioneers in Drip Irrigation Materials &amp; Turnkey Field Work
                </h2>

                <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#5A6558] sm:text-base">
                  <p>
                    Established in the year{" "}
                    <strong className="text-[#2F462F]">2014</strong>,{" "}
                    <strong className="text-[#2F462F]">
                      Design Irrigation
                    </strong>{" "}
                    is a pioneer in the field of irrigation. The Proprietor of
                    the company,{" "}
                    <strong className="text-[#2F462F]">Mr. Gopal</strong>, has
                    bestowed his{" "}
                    <strong className="text-[#2F462F]">
                      11 years experience in Agri engineering
                    </strong>{" "}
                    for the success of the company.
                  </p>
                  <p>
                    With the support of experienced staff and robust
                    infrastructure, we have carved a niche in providing premium
                    quality{" "}
                    <strong className="text-[#2F462F]">
                      Drip Irrigation Materials
                    </strong>{" "}
                    to the clients. We are also doing counter sale and
                    installation work in the field based on customer
                    requirement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Firm Modality Highlights */}
      <section className="relative flex min-h-[460px] items-center overflow-hidden bg-[#1D2D1B] py-28 text-white sm:py-36 lg:py-44">
        <Image
          src="/images/solutions/drip.jpg"
          alt="Precision drip irrigation installation and craftsmanship"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#ECC95B] sm:text-xs">
            Est. 2014 &bull; 11+ Years Agri Engineering &bull; LEED Norms
          </p>

          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.12]">
            Economy, Speed &amp; Precision Workmanship
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-white/90 sm:text-base">
            <p>
              The Firm is capable to assure prompt design services and execution
              of works well conversant with modern technology in the
              field—ideal to assert economy, speed and beautification, and LEED
              norms to fit the needs and preferences of aspirant customers.
            </p>
            <p>
              The firm enjoys its vested formulation and planning modalities of
              optimum economy, workmanship, and finishing apt to beautification
              as well as utilization.
            </p>
          </div>

          <div className="mt-9">
            <Link
              href="/solutions"
              className="inline-flex items-center justify-center rounded-md bg-[#ECC95B] px-8 py-3.5 text-xs font-extrabold uppercase tracking-[0.15em] text-[#1D2D1B] shadow-md transition-colors hover:bg-[#F5D673]"
            >
              Discover More
            </Link>
          </div>
        </div>
      </section>

      {/* Nature of Service — Image 3 Card Grid Style */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl lg:text-[2.6rem]">
              Nature of Service
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              From counter supply of drip irrigation materials to automated turf,
              plantation systems, rainwater harvesting, fountains, and pools.
            </p>
          </div>

          <ServiceShowcaseGrid />
        </div>
      </section>

      {/* Objective, Vision & Mission — Image 2 Editorial Split Style */}
      <section className="border-t border-[#E5E7EB] bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            Objective, Vision &amp; Mission
          </h2>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Rounded Field Photo */}
            <div className="lg:col-span-5">
              <div className="relative h-80 w-full overflow-hidden rounded-xl bg-[#F4F3EF] shadow-sm sm:h-[420px]">
                <Image
                  src="/images/smart-irrigation.jpg"
                  alt="Irrigation infrastructure and water management network"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Clean Editorial Narrative */}
            <div className="lg:col-span-7 space-y-4 text-sm leading-relaxed text-[#2D2D2D] sm:text-base">
              {objectives.map((obj) => (
                <p key={obj.number}>
                  <strong className="text-[#1A1A1A]">
                    Objective {obj.number} — {obj.title} ({obj.tag}):
                  </strong>{" "}
                  {obj.description}
                </p>
              ))}

              <p>
                <strong className="text-[#1A1A1A]">Our Vision:</strong>{" "}
                &ldquo;To be recognized as a dynamic, most dependable, and most
                innovative irrigation service provider in the region.&rdquo;
              </p>

              <p>
                <strong className="text-[#1A1A1A]">Our Mission:</strong>{" "}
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

      {/* Our Values */}
      <section className="border-t border-[#E6E2D5] bg-[#FAF8F2] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-semibold tracking-tight text-[#2F462F] sm:text-4xl">
            Our Values
          </h2>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left Vertical Photo Column */}
            <div className="lg:col-span-5">
              <div className="relative h-80 w-full overflow-hidden rounded-md bg-white shadow-sm sm:h-[420px] lg:h-full lg:min-h-[520px]">
                <Image
                  src="/images/solutions/landscape.jpg"
                  alt="Design Irrigation water stewardship and lush sustainable landscapes"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-6 text-white">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#ECC95B]">
                    Our Guiding Ethos • 06 Pillars
                  </p>
                  <p className="mt-1 font-heading text-xl font-bold">
                    &ldquo;Save Water, save the planet.&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* Right 2-Column Centered Icon Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {values.map((val) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.title}
                    className="group flex flex-col items-center justify-center rounded-md border border-[#E6E2D5] bg-white px-6 py-8 text-center shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-all duration-200 hover:bg-[#2F462F] hover:shadow-md"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FAF8F2] text-[#2F462F] transition-colors group-hover:bg-[#ECC95B] group-hover:text-[#1D2D1B]">
                      <Icon className="h-7 w-7" strokeWidth={1.6} />
                    </div>

                    <h3 className="mt-4 font-heading text-lg font-semibold text-[#1D2D1B] group-hover:text-white transition-colors">
                      {val.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-[#5A6558] group-hover:text-white/80 sm:text-sm transition-colors">
                      {val.quote}
                    </p>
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
