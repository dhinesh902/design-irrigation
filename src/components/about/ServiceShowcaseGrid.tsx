"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ServiceItem {
  title: string;
  description: string;
  images: string[];
}

const serviceItems: ServiceItem[] = [
  {
    title: "Turf & Golf Sprinkler Systems",
    description:
      "Design, supply & installation of automated and manual pop-up turf and golf sprinkler irrigation for lawns and sports fields.",
    images: [
      "/images/industries/golf.jpg",
      "/images/industries/sports.jpg",
      "/images/solutions/sprinkler.jpg",
    ],
  },
  {
    title: "Agri, Horticulture & Plantation Drip",
    description:
      "Design, supply & installation of drip and sprinkler irrigation systems for agriculture, horticulture, and plantation crops.",
    images: [
      "/images/solutions/drip.jpg",
      "/images/solutions/agricultural.jpg",
      "/images/products/drip-systems.jpg",
    ],
  },
  {
    title: "Installation & Maintenance Contracts",
    description:
      "Complete irrigation system installation and structured maintenance contracts for lasting field reliability.",
    images: [
      "/images/solutions/sprinkler.jpg",
      "/images/products/valves.jpg",
      "/images/products/pipes-fittings.jpg",
    ],
  },
  {
    title: "Irrigation Consultancy",
    description:
      "Expert technical consultancy tailored for all types of agricultural, commercial, and landscape irrigation requirements.",
    images: [
      "/images/resource-guide.jpg",
      "/images/about-engineering.jpg",
      "/images/smart-irrigation.jpg",
    ],
  },
  {
    title: "Fountain Systems & Water Features",
    description:
      "Supply and installation of architectural fountain systems and custom landscape water features.",
    images: [
      "/images/industries/commercial.jpg",
      "/images/solutions/landscape.jpg",
      "/images/products/pumps.jpg",
    ],
  },
  {
    title: "Rainwater Harvesting Techniques",
    description:
      "Practical rainwater harvesting techniques engineered to capture and conserve site water sustainably.",
    images: [
      "/images/solutions/water-management.jpg",
      "/images/cta-landscape.jpg",
      "/images/products/filters.jpg",
    ],
  },
  {
    title: "Water Feature Design (Electro-Mechanical)",
    description:
      "End-to-end electro-mechanical water feature engineering, hydraulics, and precision site execution.",
    images: [
      "/images/industries/residential.jpg",
      "/images/products/pumps.jpg",
      "/images/solutions/water-management.jpg",
    ],
  },
  {
    title: "Swimming Pool Design (Electro-Mechanical)",
    description:
      "Comprehensive electro-mechanical swimming pool design, filtration hydraulics, and turnkey execution.",
    images: [
      "/images/solutions/landscape.jpg",
      "/images/products/filters.jpg",
      "/images/products/pumps.jpg",
    ],
  },
  {
    title: "Smart Irrigation Technology",
    description:
      "Integrating smart irrigation technology and intelligent irrigation products for automated water savings.",
    images: [
      "/images/solutions/smart-systems.jpg",
      "/images/products/controllers.jpg",
      "/images/products/sensors-automation.jpg",
    ],
  },
];

function ServiceCard({ service }: { service: ServiceItem }) {
  const [imageIndex, setImageIndex] = useState(0);
  const total = service.images.length;

  const prevImage = () => {
    setImageIndex((prev) => (prev - 1 + total) % total);
  };

  const nextImage = () => {
    setImageIndex((prev) => (prev + 1) % total);
  };

  return (
    <div className="flex flex-col rounded-xl border border-[#CBE3F2] bg-white p-4 shadow-[0_6px_20px_rgba(38,97,156,0.04)] transition-shadow duration-200 hover:shadow-[0_14px_32px_rgba(38,97,156,0.1)]">
      {/* Title Centered Above Photo */}
      <h3 className="pb-3.5 text-center font-heading text-base font-semibold text-[#0F172A] sm:text-[17px]">
        {service.title}
      </h3>

      {/* Photo Frame with Left & Right Circular Arrow Controls */}
      <div className="relative h-56 w-full overflow-hidden rounded-lg bg-[#F2F7FA]">
        <Image
          src={service.images[imageIndex]}
          alt={service.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-all duration-300"
        />

        <button
          type="button"
          onClick={prevImage}
          aria-label={`Previous image for ${service.title}`}
          className="absolute left-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/75 text-white shadow-sm transition-colors hover:bg-black"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={nextImage}
          aria-label={`Next image for ${service.title}`}
          className="absolute right-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/75 text-white shadow-sm transition-colors hover:bg-black"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Concise Service Description Preserved Below */}
      <p className="mt-3.5 text-center text-xs leading-relaxed text-[#0F172A]">
        {service.description}
      </p>
    </div>
  );
}

export function ServiceShowcaseGrid() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {serviceItems.map((service) => (
        <ServiceCard key={service.title} service={service} />
      ))}
    </div>
  );
}
