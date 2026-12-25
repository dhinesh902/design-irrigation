export interface DivisionItem {
  slug: string;
  title: string;
  eyebrow: string;
  shortDescription: string;
  overview: string;
  heroImage: string;
  highlights: {
    title: string;
    detail: string;
  }[];
  applications: string[];
  recommendedProductSlugs: string[];
}

export type DivisionSlug =
  | "landscape-irrigation"
  | "landscape-lighting"
  | "golf-irrigation"
  | "agricultural-irrigation";

export interface HeaderDivisionLink {
  label: string;
  href: string;
  divisionSlug?: DivisionSlug;
}

export const divisions: DivisionItem[] = [
  {
    slug: "landscape-irrigation",
    title: "Landscape Irrigation",
    eyebrow: "Turf, Gardens & Commercial Grounds",
    shortDescription:
      "Discreet, quiet, and matched-precipitation irrigation systems engineered for vibrant residential, campus, hospitality, and civic landscapes.",
    overview:
      "Healthy lawns, ornamental borders, and mature avenues require tailored application rates without wasteful hardscape overspray. Design Irrigation plans and executes complete Rain Bird and precision turf networks—integrating pop-up rotors, rotary nozzles, subsurface driplines, and weather-adaptive controllers across South India.",
    heroImage: "/images/solutions/landscape.jpg",
    highlights: [
      {
        title: "Matched Precipitation",
        detail:
          "Uniform head-to-head water delivery eliminates dry patches and puddling across irregular lawn shapes.",
      },
      {
        title: "Weather-Smart Scheduling",
        detail:
          "Rain and soil-moisture sensors automatically suspend watering cycles during rainfall or cooler periods.",
      },
      {
        title: "Discreet Aesthetics",
        detail:
          "Flush pop-up sprinklers and subsurface root-zone laterals disappear cleanly beneath manicured turf.",
      },
      {
        title: "Turnkey Execution",
        detail:
          "End-to-end site survey, CAD hydraulic zoning, trenching, valve manifolding, and lifetime service support.",
      },
    ],
    applications: [
      "IT parks and corporate headquarters lawns",
      "Luxury villas, gated communities, and private estates",
      "Hotels, resorts, hospitals, and institutional campuses",
      "Public parks, medians, and landscaped walkways",
    ],
    recommendedProductSlugs: [
      "di-pro-rotor-series",
      "di-rotary-spray-nozzle",
      "di-smart-wifi-controller",
      "di-solenoid-control-valve",
      "di-pvc-riser-manifold",
      "di-rain-soil-sensor-kit",
    ],
  },
  {
    slug: "landscape-lighting",
    title: "Landscape Lighting",
    eyebrow: "Outdoor Illumination & Water Feature Integration",
    shortDescription:
      "Architectural outdoor illumination, pathway accents, garden uplighting, and illuminated water feature solutions built for exterior environments.",
    overview:
      "Thoughtful outdoor lighting extends the beauty, safety, and usability of landscaped grounds after dusk. Alongside precision irrigation and PEM Fountains Canada water features, Design Irrigation supports cohesive outdoor illumination for driveways, garden walkways, specimen trees, and architectural water displays.",
    heroImage: "/images/industries/commercial.jpg",
    highlights: [
      {
        title: "Pathway & Courtyard Glow",
        detail:
          "Warm low-glare luminaire layouts guide pedestrians safely along garden trails, steps, and entrances.",
      },
      {
        title: "Tree & Facade Uplighting",
        detail:
          "Focused beams highlight mature tree canopies, pergolas, stone masonry, and botanical focal points.",
      },
      {
        title: "Water Feature Sync",
        detail:
          "Submersible and perimeter lighting coordinated seamlessly with architectural fountains and reflecting pools.",
      },
      {
        title: "Weatherproof Durability",
        detail:
          "IP-rated outdoor enclosures and sealed low-voltage cabling engineered for tropical monsoon reliability.",
      },
    ],
    applications: [
      "Corporate campus plazas and illuminated walkways",
      "Hospitality resorts, courtyards, and poolside decks",
      "Architectural fountains and civic park features",
      "Private estate gardens, driveways, and pergola zones",
    ],
    recommendedProductSlugs: [
      "di-smart-wifi-controller",
      "di-solenoid-control-valve",
      "di-pvc-riser-manifold",
      "di-multistage-booster-pump",
      "di-rain-soil-sensor-kit",
      "di-rotary-spray-nozzle",
    ],
  },
  {
    slug: "golf-irrigation",
    title: "Golf Irrigation",
    eyebrow: "Championship Fairways, Greens & Sports Turf",
    shortDescription:
      "High-precision valve-in-head rotors, central decoder controls, and filtration pump stations engineered for tournament-grade turf.",
    overview:
      "Golf courses and premier athletic fields demand millimeter-level moisture consistency across rolling elevation changes and micro-climates. Design Irrigation supplies central two-wire decoder architectures, heavy-duty long-throw turf rotors, and high-flow headworks built to keep greens firm, fast, and resilient year-round.",
    heroImage: "/images/industries/golf.jpg",
    highlights: [
      {
        title: "Individual Head Control",
        detail:
          "Two-wire central decoder management lets turf superintendents fine-tune each rotor station independently.",
      },
      {
        title: "Wind-Resilient Coverage",
        detail:
          "High-throw gear-driven rotors maintain crisp distribution uniformity even under open-course crosswinds.",
      },
      {
        title: "High-Capacity Pump Stations",
        detail:
          "Multistage booster pumping paired with primary hydrocyclone and automatic screen filtration protection.",
      },
      {
        title: "Turf Moisture Telemetry",
        detail:
          "Real-time flow tracking and soil-sensor feedback conserve water while protecting championship root zones.",
      },
    ],
    applications: [
      "18-hole and 9-hole golf course fairways, tees, and greens",
      "Driving ranges and short-game practice complexes",
      "Multi-purpose sports stadiums and turf pitches",
      "Large municipal turf parks and recreational greens",
    ],
    recommendedProductSlugs: [
      "di-central-decoder-controller",
      "di-pro-rotor-series",
      "di-multistage-booster-pump",
      "di-pressure-regulating-valve",
      "di-disc-screen-filter",
      "di-lora-telemetry-node",
    ],
  },
  {
    slug: "agricultural-irrigation",
    title: "Agricultural Irrigation",
    eyebrow: "Precision Field, Orchard & Plantation Networks",
    shortDescription:
      "High-uniformity inline drip systems, fertigation headworks, and automated filtration engineered to boost crop yield while conserving water.",
    overview:
      "Modern farming requires precise water and nutrient delivery across varying soil profiles, slopes, and crop rows. Design Irrigation designs and commissions complete agricultural irrigation infrastructure—from borewell transfer pumping and disc filtration banks to pressure-compensating driplines for enduring farm productivity.",
    heroImage: "/images/solutions/agricultural.jpg",
    highlights: [
      {
        title: "Pressure-Compensating Drip",
        detail:
          "Uniform emitter discharge from the start to the tail end of long field laterals and sloped plantations.",
      },
      {
        title: "Integrated Fertigation",
        detail:
          "Delivers water-soluble nutrients directly to active root zones for higher crop quality and lower input loss.",
      },
      {
        title: "Heavy-Duty Filtration",
        detail:
          "Hydrocyclone sand separators and disc/screen filters guard emitters from silt, organics, and scale.",
      },
      {
        title: "Automated Block Valves",
        detail:
          "Scheduled hydraulic zone switching reduces farm labor while maximizing pumping energy efficiency.",
      },
    ],
    applications: [
      "Orchards, coconut groves, vineyards, and plantations",
      "Row crops, vegetables, and high-value horticulture",
      "Polyhouses, greenhouses, and commercial nurseries",
      "Multi-acre private farms and agricultural estates",
    ],
    recommendedProductSlugs: [
      "di-pc-inline-dripline",
      "di-micro-emitter-manifold",
      "di-hydrocyclone-separator",
      "di-agricultural-transfer-pump",
      "di-hdpe-manifold-fittings",
      "di-disc-screen-filter",
    ],
  },
];

export const headerDivisionLinks: HeaderDivisionLink[] = [
  {
    label: "Landscape Irrigation",
    href: "/divisions/landscape-irrigation",
    divisionSlug: "landscape-irrigation",
  },
  {
    label: "Landscape Lighting",
    href: "/divisions/landscape-lighting",
    divisionSlug: "landscape-lighting",
  },
  {
    label: "Golf Irrigation",
    href: "/divisions/golf-irrigation",
    divisionSlug: "golf-irrigation",
  },
  {
    label: "Agricultural Irrigation",
    href: "/divisions/agricultural-irrigation",
    divisionSlug: "agricultural-irrigation",
  },
  {
    label: "Company",
    href: "/about",
  },
];

export function getDivisionBySlug(slug: string): DivisionItem | undefined {
  return divisions.find((d) => d.slug === slug);
}
