export interface Industry {
  slug: string;
  name: string;
  homeLabel: string;
  shortDescription: string;
  heroImage: string;
  overview: string;
  challenges: string[];
  approach: string[];
  recommendedSolutionSlugs: string[];
  recommendedProductSlugs: string[];
}

export const industries: Industry[] = [
  {
    slug: "agriculture-and-farming",
    name: "Agriculture and Farming",
    homeLabel: "Agriculture",
    shortDescription:
      "Precision drip, filtration, and mainline networks built for orchards, row crops, and large-scale farming operations.",
    heroImage: "/images/industries/agriculture.jpg",
    overview:
      "Agricultural producers face increasing pressure to grow healthier, more uniform crops using less water and energy. Design Irrigation partners with farms, orchards, and agribusinesses to supply rugged filtration, pressure-compensating driplines, transfer pumps, and wireless field telemetry.",
    challenges: [
      "Uneven water distribution across long crop rows and sloped fields",
      "Sediment and biological load from borewells, ponds, and open canals",
      "High labor and energy costs associated with manual valve operation",
    ],
    approach: [
      "Multi-stage hydrocyclone and disc filtration engineered for source water quality",
      "Pressure-compensating inline drip and heavy-duty HDPE distribution lines",
      "Automated field valves and wireless telemetry for zoned fertigation and irrigation",
    ],
    recommendedSolutionSlugs: [
      "agricultural-irrigation",
      "drip-irrigation",
      "water-management-solutions",
    ],
    recommendedProductSlugs: [
      "di-pc-inline-dripline",
      "di-hydrocyclone-separator",
      "di-agricultural-transfer-pump",
      "di-lora-telemetry-node",
    ],
  },
  {
    slug: "residential-landscapes",
    name: "Residential Landscapes",
    homeLabel: "Residential Gardens",
    shortDescription:
      "Quiet, discreet, and weather-smart watering systems that keep home lawns and gardens thriving effortlessly.",
    heroImage: "/images/industries/residential.jpg",
    overview:
      "Homeowners want vibrant lawns, lush flowerbeds, and healthy trees without constant manual hose watering or high water bills. Our residential irrigation systems combine matched-precipitation rotary nozzles, micro-drip zones, and Wi-Fi weather controllers.",
    challenges: [
      "Overwatering lawns while delicate shrubs and planters remain under-hydrated",
      "Overspray onto walkways, driveways, and exterior walls",
      "Forgetting to turn off timers during rainy or cool weeks",
    ],
    approach: [
      "Hydrozoning that separates turf rotors from low-flow shrub and planter drip lines",
      "Multi-stream rotary nozzles that apply water gently to prevent runoff",
      "App-connected smart controllers with rain and soil moisture sensors",
    ],
    recommendedSolutionSlugs: [
      "landscape-irrigation",
      "smart-irrigation-systems",
      "drip-irrigation",
    ],
    recommendedProductSlugs: [
      "di-smart-wifi-controller",
      "di-rotary-spray-nozzle",
      "di-pc-inline-dripline",
      "di-rain-soil-sensor-kit",
    ],
  },
  {
    slug: "commercial-landscapes",
    name: "Commercial Landscapes",
    homeLabel: "Commercial Landscapes",
    shortDescription:
      "Dependable, centrally managed irrigation infrastructure for corporate campuses, hospitality resorts, and retail plazas.",
    heroImage: "/images/industries/commercial.jpg",
    overview:
      "First impressions matter for business parks, hotels, and civic developments. Design Irrigation delivers vandal-resistant pop-up rotors, two-wire decoder control, and flow-sensing diagnostics that keep commercial grounds welcoming while protecting maintenance budgets.",
    challenges: [
      "Managing complex multi-zone landscapes across sprawling campuses",
      "Undetected lateral or mainline leaks causing property damage and waste",
      "Heavy foot traffic and frequent mowing near sprinkler heads",
    ],
    approach: [
      "Centralized smart and two-wire decoder controllers with flow-alarm shutoff",
      "Articulated swing joints and heavy-duty wiper-seal pop-up rotors",
      "Booster pump and pressure regulation packages for steady multi-zone performance",
    ],
    recommendedSolutionSlugs: [
      "landscape-irrigation",
      "smart-irrigation-systems",
      "water-management-solutions",
    ],
    recommendedProductSlugs: [
      "di-central-decoder-controller",
      "di-pro-rotor-series",
      "di-solenoid-control-valve",
      "di-multistage-booster-pump",
    ],
  },
  {
    slug: "sports-fields",
    name: "Sports Fields",
    homeLabel: "Sports Grounds",
    shortDescription:
      "High-uniformity turf rotors and safe subsurface valve layouts engineered for stadiums, pitches, and athletic complexes.",
    heroImage: "/images/industries/sports.jpg",
    overview:
      "Consistent playing surfaces depend on deep, resilient turfgrass roots and even surface moisture. Our sports field irrigation packages focus on athlete safety, head-to-head coverage uniformity, and fast irrigation windows between practice and match schedules.",
    challenges: [
      "Maintaining uniform turf density across high-wear goalmouths and midfields",
      "Ensuring zero surface hazards for players during active competition",
      "Tight night-time watering windows requiring reliable flow and pressure",
    ],
    approach: [
      "Turf-cup and rubber-cover gear-driven rotors seated flush with playing grade",
      "Dedicated booster pumping and pressure-stabilized solenoid manifolds",
      "Scheduled cycle-and-soak programming via smart central control",
    ],
    recommendedSolutionSlugs: [
      "sprinkler-irrigation",
      "smart-irrigation-systems",
      "water-management-solutions",
    ],
    recommendedProductSlugs: [
      "di-pro-rotor-series",
      "di-pvc-riser-manifold",
      "di-central-decoder-controller",
      "di-multistage-booster-pump",
    ],
  },
  {
    slug: "golf-courses",
    name: "Golf Courses",
    homeLabel: "Golf Courses",
    shortDescription:
      "Precision course-wide control, long-throw rotors, and booster pumping for tees, fairways, and championship greens.",
    heroImage: "/images/industries/golf.jpg",
    overview:
      "Golf course superintendents balance playability, turf health, and strict water stewardship across expansive terrain. Design Irrigation supports golf facilities with two-wire decoder control, precision gear-driven rotors, and high-capacity filtration and pump headworks.",
    challenges: [
      "Balancing moisture precisely across greens, bunkers, tees, and undulating fairways",
      "High wiring and maintenance complexity over multi-kilometer pipe networks",
      "Managing surface pond, effluent, or borewell water quality consistently",
    ],
    approach: [
      "Two-wire decoder control platforms simplifying long-distance station management",
      "Check-valve rotors and pressure-regulated valves for elevation changes",
      "Primary hydrocyclone separation and multistage pump station integration",
    ],
    recommendedSolutionSlugs: [
      "sprinkler-irrigation",
      "smart-irrigation-systems",
      "water-management-solutions",
    ],
    recommendedProductSlugs: [
      "di-central-decoder-controller",
      "di-pro-rotor-series",
      "di-hydrocyclone-separator",
      "di-lora-telemetry-node",
    ],
  },
  {
    slug: "greenhouses",
    name: "Greenhouses",
    homeLabel: "Nurseries and Greenhouses",
    shortDescription:
      "Micro-emitter manifolds, fine filtration, and automated zone cycling for controlled-environment nurseries and greenhouses.",
    heroImage: "/images/industries/greenhouses.jpg",
    overview:
      "Protected horticulture demands accurate, repeatable irrigation intervals across dense propagation tables, hanging baskets, and container benches. Our micro-irrigation, filtration, and automated valve solutions give growers dependable moisture control.",
    challenges: [
      "Fine emitter clogging caused by dissolved minerals or nutrient solutions",
      "Varying water demand across plant growth stages and container sizes",
      "Need for frequent short pulse cycles rather than long soak intervals",
    ],
    approach: [
      "Fine-micron disc filtration protecting micro-tubes and button drippers",
      "Modular multi-outlet emitter stakes for uniform container hydration",
      "Responsive electric solenoid manifolds paired with automated timers",
    ],
    recommendedSolutionSlugs: [
      "drip-irrigation",
      "smart-irrigation-systems",
      "water-management-solutions",
    ],
    recommendedProductSlugs: [
      "di-micro-emitter-manifold",
      "di-disc-screen-filter",
      "di-solenoid-control-valve",
      "di-rain-soil-sensor-kit",
    ],
  },
];

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}
