export type ResourceCategory =
  | "Blogs & Articles"
  | "Irrigation Guides"
  | "Product Catalogues"
  | "Brochures"
  | "Technical Documents"
  | "News & Updates";

export interface ResourceItem {
  slug: string;
  title: string;
  category: ResourceCategory;
  summary: string;
  readTime: string;
  publishedLabel: string;
  image: string;
  featuredOnHome?: boolean;
  sections: {
    heading: string;
    body: string;
  }[];
  downloadableSummary?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export const resourceCategories: ResourceCategory[] = [
  "Blogs & Articles",
  "Irrigation Guides",
  "Product Catalogues",
  "Brochures",
  "Technical Documents",
  "News & Updates",
];

export const resources: ResourceItem[] = [
  {
    slug: "drip-vs-sprinkler-irrigation-guide",
    title: "Drip vs. Sprinkler Irrigation: Selecting the Right System by Crop & Soil",
    category: "Irrigation Guides",
    summary:
      "A practical engineering comparison covering soil infiltration rates, wind losses, water pressure requirements, and maintenance profiles.",
    readTime: "6 min read",
    publishedLabel: "Engineering Guide",
    image: "/images/solutions/drip.jpg",
    featuredOnHome: true,
    sections: [
      {
        heading: "Matching Delivery Method to Plant Root Structure",
        body: "Drip irrigation excels for row crops, orchards, vineyards, and dense ornamental shrub beds where delivering water directly to the root zone minimizes surface evaporation and weed growth. Sprinkler irrigation remains ideal for turfgrass, cover crops, and uniform germination across wide areas.",
      },
      {
        heading: "Soil Texture and Application Rate",
        body: "Clay and heavy loam soils absorb water slowly; using low-precipitation rotary nozzles or inline drip prevents surface runoff and pooling. Sandy soils drain rapidly and benefit from shorter, more frequent pulse cycles with pressure-compensating emitters.",
      },
      {
        heading: "Filtration and Hydraulic Preparation",
        body: "While sprinkler nozzles tolerate modest suspended particles with built-in inlet screens, drip laterals require dedicated disc or screen filtration matched to emitter orifice geometry.",
      },
    ],
  },
  {
    slug: "smart-weather-controllers-water-conservation",
    title: "How Weather-Based Smart Controllers Reduce Seasonal Overwatering",
    category: "Blogs & Articles",
    summary:
      "Understanding evapotranspiration scheduling, soil moisture interlocks, and cycle-and-soak programming for modern landscapes.",
    readTime: "5 min read",
    publishedLabel: "Water Conservation",
    image: "/images/smart-irrigation.jpg",
    featuredOnHome: true,
    sections: [
      {
        heading: "Beyond Fixed Timer Schedules",
        body: "Traditional irrigation timers often run the same duration in spring and autumn as during peak summer heat. Weather-adaptive controllers dynamically scale runtimes using local temperature, humidity, solar radiation, and rainfall data.",
      },
      {
        heading: "Pairing Controllers with Physical Sensors",
        body: "Adding a root-zone soil moisture probe and rain shutoff switch ensures the controller checks ground truth before opening solenoid valves—preventing unnecessary cycles immediately following rainfall.",
      },
      {
        heading: "Cycle-and-Soak for Sloped Terrain",
        body: "Splitting a single long watering cycle into multiple shorter pulses separated by soak periods gives water time to infiltrate dense soils without running off into storm drains.",
      },
    ],
  },
  {
    slug: "headworks-filtration-sizing-checklist",
    title: "Filtration & Headworks Design Checklist for Agricultural Drip Networks",
    category: "Technical Documents",
    summary:
      "Key engineering factors when selecting hydrocyclone sand separators, disc filters, and pressure-control valves at the pump station.",
    readTime: "7 min read",
    publishedLabel: "Technical Reference",
    image: "/images/solutions/water-management.jpg",
    featuredOnHome: true,
    downloadableSummary:
      "Design Irrigation Technical Checklist: Evaluate water source turbidity, select primary sand separation before fine disc filtration, include differential pressure gauges upstream and downstream, and add air-release and pressure-regulating valves at sub-main headers.",
    sections: [
      {
        heading: "Evaluating Source Water Quality",
        body: "Borewell water frequently carries fine sand and grit suited for hydrocyclone pre-separation, whereas surface ponds and canals introduce algae and organic debris better captured by depth disc filters.",
      },
      {
        heading: "Differential Pressure Monitoring",
        body: "Installing pressure gauges on both inlet and outlet headers lets operators schedule timely manual or automatic backflushing before flow starvation affects downstream emitters.",
      },
      {
        heading: "Surge Protection and Air Relief",
        body: "Positioning air-release valves at high elevation points and slow-closing solenoid or hydraulic valves prevents destructive vacuum collapse and water hammer during pump startup and shutdown.",
      },
    ],
  },
  {
    slug: "design-irrigation-full-line-overview-catalogue",
    title: "Design Irrigation Product Portfolio & Systems Catalogue",
    category: "Product Catalogues",
    summary:
      "Structured overview of Design Irrigation sprinklers, driplines, controllers, valves, filters, pumps, fittings, and telemetry sensors.",
    readTime: "Reference Overview",
    publishedLabel: "Product Catalogue",
    image: "/images/resource-guide.jpg",
    downloadableSummary:
      "Design Irrigation Product Portfolio Overview covering Sprinklers, Drip Irrigation Systems, Irrigation Controllers, Valves, Filters, Pumps, Pipes & Fittings, and Sensors & Automation. Contact sales@designirrigation.com for project-specific hydraulic curves and SKU schedules.",
    sections: [
      {
        heading: "Eight Integrated Product Families",
        body: "Our catalog is organized across eight interlocking categories—ensuring seamless hydraulic and electrical compatibility from the pump intake all the way to the emission point.",
      },
      {
        heading: "Requesting Project-Specific Sizing & Datasheets",
        body: "Because flow rates, pipe diameters, and pressure ratings depend on site topography and crop/turf water demand, our technical team prepares tailored bill-of-materials and hydraulic schedules upon request.",
      },
    ],
  },
  {
    slug: "smart-landscape-sustainability-brochure",
    title: "Sustainable Landscape & Commercial Turf Irrigation Solutions Brochure",
    category: "Brochures",
    summary:
      "Executive overview of hydrozoning, matched-precipitation rotary nozzles, and central decoder control for commercial developments.",
    readTime: "4 min read",
    publishedLabel: "Solutions Brochure",
    image: "/images/solutions/landscape.jpg",
    downloadableSummary:
      "Design Irrigation Commercial Landscape Brochure: Hydrozoning principles, two-wire central control, matched-precipitation sprinklers, and rainwater-ready management.",
    sections: [
      {
        heading: "Designed for Commercial & Municipal Efficiency",
        body: "Commercial landscapes balance visual excellence with long-term operating costs. Separating turf areas from drip-irrigated planting beds immediately cuts overspray and runoff.",
      },
      {
        heading: "Two-Wire Control & Leak Detection",
        body: "Combining decoder control with mainline flow sensing alerts facility managers to broken heads or pipe leaks so water waste is stopped automatically.",
      },
    ],
  },
  {
    slug: "expanding-smart-telemetry-product-updates",
    title: "Product Update: Unified Telemetry & Multi-Zone Sensor Interlocks",
    category: "News & Updates",
    summary:
      "Highlights on integrating wireless field telemetry nodes with weather-adaptive controllers across agricultural and turf sites.",
    readTime: "4 min read",
    publishedLabel: "Product Update",
    image: "/images/solutions/smart-systems.jpg",
    featuredOnHome: true,
    sections: [
      {
        heading: "Bridging Remote Blocks Without Heavy Trenching",
        body: "Long cable runs across established estates and multi-block farms are costly to install and maintain. Low-power wireless field nodes let operators monitor line pressure and pulse flow meters without long trenching runs.",
      },
      {
        heading: "Actionable Field Diagnostics",
        body: "Combining flow totals with controller station logs helps maintenance teams detect clogged filters, stuck valves, or mainline pressure drops early in the irrigation cycle.",
      },
    ],
  },
];

export const faqs: FaqItem[] = [
  {
    category: "System Selection",
    question: "How do I choose between drip irrigation and sprinkler irrigation?",
    answer:
      "Drip irrigation is ideal for row crops, orchards, shrub beds, and containers where direct root-zone moisture reduces evaporation and weed growth. Sprinkler irrigation is best suited for turfgrass, sports fields, golf courses, and uniform surface coverage.",
  },
  {
    category: "Smart Automation",
    question: "Can existing manual or timer-based systems be upgraded to smart irrigation?",
    answer:
      "Yes. In most installations, replacing an older wall timer with a DI-ClimaSmart Wi-Fi Controller and adding compatible rain or soil moisture sensors upgrades scheduling immediately without re-trenching existing 24V AC valve wiring.",
  },
  {
    category: "Filtration & Maintenance",
    question: "Why is filtration essential for drip irrigation systems?",
    answer:
      "Drip emitters contain narrow labyrinth passages designed to regulate slow flow. Without properly sized disc, screen, or hydrocyclone filtration, sand, silt, or algae can clog emitters and reduce field uniformity.",
  },
  {
    category: "Project Support",
    question: "How can I obtain detailed hydraulic specifications or a project quote?",
    answer:
      "Share your site area, water source details, and crop or landscape layout through our Contact Us form or WhatsApp support link. Our engineering team prepares tailored product recommendations and technical datasheets.",
  },
];

export function getResourceBySlug(slug: string): ResourceItem | undefined {
  return resources.find((r) => r.slug === slug);
}
