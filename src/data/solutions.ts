export interface Solution {
  slug: string;
  title: string;
  shortDescription: string;
  heroImage: string;
  overview: string;
  benefits: string[];
  applications: string[];
  recommendedProductSlugs: string[];
  highlightTag: string;
}

export const solutions: Solution[] = [
  {
    slug: "agricultural-irrigation",
    title: "Agricultural Irrigation",
    highlightTag: "Field & Orchard Systems",
    shortDescription:
      "High-uniformity irrigation systems engineered to maximize crop yield while conserving water and pumping energy.",
    heroImage: "/images/solutions/agricultural.jpg",
    overview:
      "Modern agriculture demands precision water and nutrient delivery across varying soils, slopes, and crop canopies. Design Irrigation engineers complete agricultural networks—integrating filtration headworks, mainline hydraulics, pressure regulation, and field emission—to deliver consistent root-zone moisture across hectares.",
    benefits: [
      "Uniform water distribution across uneven topography and long field rows",
      "Reduced evaporation and deep-percolation water losses",
      "Compatible with precision fertigation and automated block scheduling",
      "Modular headworks designed for straightforward seasonal maintenance",
    ],
    applications: [
      "Row crops and open-field vegetables",
      "Fruit orchards, vineyards, and plantation crops",
      "Broadacre nurseries and seed production farms",
      "Protected polyhouse and greenhouse cultivation",
    ],
    recommendedProductSlugs: [
      "di-pc-inline-dripline",
      "di-hydrocyclone-separator",
      "di-agricultural-transfer-pump",
      "di-hdpe-manifold-fittings",
    ],
  },
  {
    slug: "landscape-irrigation",
    title: "Landscape Irrigation",
    highlightTag: "Commercial & Residential Greenspaces",
    shortDescription:
      "Discreet, quiet, and matched-precipitation turf and garden irrigation tailored for vibrant urban and estate landscapes.",
    heroImage: "/images/solutions/landscape.jpg",
    overview:
      "Healthy turfgrass, ornamental borders, and mature trees have distinct watering requirements. Our landscape irrigation solutions zone sprinklers, rotary nozzles, and subsurface drip laterals separately so every micro-climate receives optimal hydration without overspray onto hardscapes.",
    benefits: [
      "Matched precipitation rates prevent dry patches and surface runoff",
      "Discreet pop-up heads and subsurface lines preserve visual aesthetics",
      "Automated rain and soil moisture shutoffs eliminate wasted cycles",
      "Quiet gear-driven operation suited for hospitality and residential grounds",
    ],
    applications: [
      "Corporate headquarters and campus greenways",
      "Luxury residential gardens and private estates",
      "Hospitality resorts, hotels, and public parks",
      "Median strips, rooftop terraces, and urban streetscapes",
    ],
    recommendedProductSlugs: [
      "di-pro-rotor-series",
      "di-rotary-spray-nozzle",
      "di-smart-wifi-controller",
      "di-pvc-riser-manifold",
    ],
  },
  {
    slug: "drip-irrigation",
    title: "Drip Irrigation",
    highlightTag: "Precision Root-Zone Delivery",
    shortDescription:
      "Direct root-zone hydration using pressure-compensating emitters and inline driplines for maximum water-use efficiency.",
    heroImage: "/images/solutions/drip.jpg",
    overview:
      "Drip irrigation delivers slow, measured water directly to the plant root zone—bypassing wind drift and minimizing foliar disease pressure. Design Irrigation supplies pressure-compensating driplines, micro-emitters, and multi-stage filtration engineered to perform season after season.",
    benefits: [
      "Dramatically reduces surface evaporation and weed germination between rows",
      "Pressure-compensating emitters maintain even output on sloped terrain",
      "Ideal for irregular planting beds, narrow strips, and container setups",
      "Supports low-pressure operation for lower energy demand",
    ],
    applications: [
      "Orchards, vineyards, and high-value specialty crops",
      "Shrub beds, hedges, and groundcover plantings",
      "Greenhouse benches and nursery container blocks",
      "Subsurface turf irrigation in high-traffic zones",
    ],
    recommendedProductSlugs: [
      "di-pc-inline-dripline",
      "di-micro-emitter-manifold",
      "di-disc-screen-filter",
      "di-pressure-regulating-valve",
    ],
  },
  {
    slug: "sprinkler-irrigation",
    title: "Sprinkler Irrigation",
    highlightTag: "Uniform Overhead Coverage",
    shortDescription:
      "Durable gear-driven rotors and multi-stream rotary nozzles built for even coverage across expansive turf and crops.",
    heroImage: "/images/solutions/sprinkler.jpg",
    overview:
      "From compact courtyard lawns to championship athletic turf and field crops, sprinkler irrigation remains essential for cooling canopies, germinating seedbeds, and maintaining dense grass coverage. Our rotor and rotary nozzle families balance throw distance, droplet size, and wind resilience.",
    benefits: [
      "Uniform head-to-head coverage minimizes localized dry spots",
      "Heavy-duty wiper seals and check valves withstand sandy soils and traffic",
      "Multi-stream rotary options lower application rates on heavy soils",
      "Easy arc and radius calibration reduces overspray onto pathways",
    ],
    applications: [
      "Municipal sports fields and stadium pitches",
      "Golf course fairways, tees, and greens",
      "Residential lawns and public recreation parks",
      "Field crop germination and frost-protection setups",
    ],
    recommendedProductSlugs: [
      "di-pro-rotor-series",
      "di-rotary-spray-nozzle",
      "di-solenoid-control-valve",
      "di-pvc-riser-manifold",
    ],
  },
  {
    slug: "smart-irrigation-systems",
    title: "Smart Irrigation Systems",
    highlightTag: "Weather & Sensor Automation",
    shortDescription:
      "Connected controllers, soil moisture sensing, and wireless telemetry that automate schedules based on real-time conditions.",
    heroImage: "/images/solutions/smart-systems.jpg",
    overview:
      "Static timer schedules waste water whenever weather cools or rain falls. Design Irrigation's smart systems unify cloud-connected controllers, local weather intelligence, soil moisture probes, and flow diagnostics so your system irrigates strictly when and where plants need water.",
    benefits: [
      "Dynamic weather-based adjustments respond automatically to seasonal shifts",
      "Soil moisture and rain sensors halt unnecessary watering cycles immediately",
      "Flow monitoring flags mainline breaks or valve faults before damage spreads",
      "Remote multi-site management simplifies oversight for facility teams",
    ],
    applications: [
      "Multi-site commercial and municipal portfolios",
      "Smart residential gardens and eco-communities",
      "Precision automated agricultural blocks",
      "Golf and sports turf facilities seeking tight moisture budgets",
    ],
    recommendedProductSlugs: [
      "di-smart-wifi-controller",
      "di-central-decoder-controller",
      "di-rain-soil-sensor-kit",
      "di-lora-telemetry-node",
    ],
  },
  {
    slug: "water-management-solutions",
    title: "Water Management Solutions",
    highlightTag: "Pumping, Filtration & Hydraulics",
    shortDescription:
      "End-to-end headworks engineering combining booster pumping, filtration, pressure regulation, and flow protection.",
    heroImage: "/images/solutions/water-management.jpg",
    overview:
      "Every dependable irrigation network begins at the water source. Our Water Management Solutions integrate primary sand separation, disc/screen filtration, multistage pumping, and hydraulic control valves to protect downstream assets and optimize every liter pumped.",
    benefits: [
      "Protects sensitive emitters and solenoid valves from suspended grit and algae",
      "Stabilizes system operating pressure across varying zone demands",
      "Variable-speed pumping compatibility reduces peak electrical draw",
      "Integrated isolation and relief valves safeguard mainlines against surge",
    ],
    applications: [
      "Borewell, canal, and reservoir intake pump stations",
      "Reclaimed water and rainwater harvesting distribution",
      "Large agricultural and golf course central headworks",
      "Commercial campus booster and filtration rooms",
    ],
    recommendedProductSlugs: [
      "di-multistage-booster-pump",
      "di-disc-screen-filter",
      "di-hydrocyclone-separator",
      "di-pressure-regulating-valve",
    ],
  },
];

export function getSolutionBySlug(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug);
}
