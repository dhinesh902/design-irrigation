export interface ProductCategory {
  slug: string;
  name: string;
  description: string;
  image: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  shortDescription: string;
  overview: string;
  image: string;
  featured: boolean;
  keyFeatures: string[];
  specifications: ProductSpecification[];
  applications: string[];
  relatedSlugs: string[];
  datasheetSummary: string;
}

export const productCategories: ProductCategory[] = [
  {
    slug: "sprinklers",
    name: "Sprinklers",
    description:
      "Rotors, MP Rotators, rotary nozzles, spray bodies, bubblers, micro-sprays, ST systems, and hose-end sprinkler kits.",
    image: "/images/products/sprinklers.jpg",
  },
  {
    slug: "drip-systems",
    name: "Drip Irrigation Systems",
    description:
      "Drip distribution lines, dripline, control zone components, emission devices, micro-irrigation, and drip tools.",
    image: "/images/products/drip-systems.jpg",
  },
  {
    slug: "controllers",
    name: "Irrigation Controllers",
    description:
      "Hydrawise, two-wire, battery-operated, traditional, and central control water management software.",
    image: "/images/products/controllers.jpg",
  },
  {
    slug: "valves",
    name: "Valves",
    description:
      "Electric and brass valves, quick couplers, valve boxes, and complete valve accessories.",
    image: "/images/products/valves.jpg",
  },
  {
    slug: "filters",
    name: "Filters",
    description:
      "Filters, filtration assemblies, and site drainage solutions built to protect emitters and turf.",
    image: "/images/products/filters.jpg",
  },
  {
    slug: "pumps",
    name: "Pumps",
    description:
      "Pumps, pump stations, and threaded pump connectors (Type-C and assembly configurations).",
    image: "/images/products/pumps.jpg",
  },
  {
    slug: "pipes-fittings",
    name: "Pipes and Fittings",
    description:
      "Irrigation pipes, foot batten adaptors with M.S. saddle, coupled bends, coupled tees, end caps, and tools.",
    image: "/images/products/pipes-fittings.jpg",
  },
  {
    slug: "sensors-automation",
    name: "Sensors and Automation",
    description:
      "Flow sensors, water meters, connected devices, remotes, accessories, and support models.",
    image: "/images/products/sensors-automation.jpg",
  },
];

const categoryImageMap: Record<string, string> = {
  sprinklers: "/images/products/sprinklers.jpg",
  "drip-systems": "/images/products/drip-systems.jpg",
  controllers: "/images/products/controllers.jpg",
  valves: "/images/products/valves.jpg",
  filters: "/images/products/filters.jpg",
  pumps: "/images/products/pumps.jpg",
  "pipes-fittings": "/images/products/pipes-fittings.jpg",
  "sensors-automation": "/images/products/sensors-automation.jpg",
};

const categoryNameMap: Record<string, string> = Object.fromEntries(
  productCategories.map((c) => [c.slug, c.name])
);

const coreProducts: Product[] = [
  {
    id: "di-spr-01",
    slug: "di-pro-rotor-series",
    name: "DI-Pro Gear-Driven Turf Rotor",
    categorySlug: "sprinklers",
    categoryName: "Sprinklers",
    shortDescription:
      "Heavy-duty pop-up gear-driven rotor delivering uniform water distribution across medium to large turf zones.",
    overview:
      "Engineered for commercial landscapes, parks, and athletic fields, the DI-Pro Gear-Driven Turf Rotor pairs a sealed water-lubricated gear drive with interchangeable matched-precipitation nozzles to minimize dry spots and runoff.",
    image: "/images/products/sprinklers.jpg",
    featured: true,
    keyFeatures: [
      "Top-adjustable arc setting for rapid field calibration",
      "Check-valve option to prevent low-head drainage on sloped terrain",
      "Heavy-duty wiper seal protecting riser assembly from grit and debris",
      "Interchangeable nozzle tree for tailored radius and flow matching",
    ],
    specifications: [
      { label: "Body Construction", value: "Impact-resistant engineering polymer & stainless riser options" },
      { label: "Arc Adjustment", value: "Configurable partial to full-circle coverage" },
      { label: "Inlet Connection", value: "Standard threaded bottom inlet (configurable sizes)" },
      { label: "Operating Pressure", value: "Configurable per nozzle selection and site hydraulics" },
      { label: "Pop-Up Height", value: "Multiple turf and shrub riser heights available" },
    ],
    applications: [
      "Commercial corporate campuses",
      "Sports fields and municipal parks",
      "Large residential lawns",
      "Golf course roughs and fairways",
    ],
    relatedSlugs: ["di-rotary-spray-nozzle", "di-smart-wifi-controller", "di-solenoid-control-valve"],
    datasheetSummary:
      "DI-Pro Gear-Driven Turf Rotor technical overview, nozzle selection guidance, and hydraulic layout notes.",
  },
  {
    id: "di-spr-02",
    slug: "di-rotary-spray-nozzle",
    name: "DI-MultiStream Rotary Nozzle",
    categorySlug: "sprinklers",
    categoryName: "Sprinklers",
    shortDescription:
      "Multi-trajectory rotating stream nozzle designed for low precipitation rates and high wind resistance.",
    overview:
      "The DI-MultiStream Rotary Nozzle retrofits standard pop-up spray bodies to apply water slowly and evenly, helping soils absorb moisture without surface pooling or mist drift.",
    image: "/images/products/sprinklers.jpg",
    featured: false,
    keyFeatures: [
      "Low application rate engineered to reduce runoff on clay soils and slopes",
      "Wind-resistant multi-stream trajectories for consistent edge coverage",
      "Removable inlet screen protecting orifices from suspended particles",
      "Color-coded nozzle options for intuitive zoning",
    ],
    specifications: [
      { label: "Spray Pattern", value: "Adjustable arc and fixed strip variants" },
      { label: "Compatibility", value: "Standard female-threaded pop-up spray bodies" },
      { label: "Filtration", value: "Integrated removable micro-screen" },
      { label: "Flow & Radius", value: "Configurable by arc model and operating pressure" },
    ],
    applications: [
      "Residential garden beds and turf strips",
      "Sloped commercial embankments",
      "Narrow parkways and medians",
    ],
    relatedSlugs: ["di-pro-rotor-series", "di-pressure-regulating-valve", "di-rain-soil-sensor-kit"],
    datasheetSummary:
      "DI-MultiStream Rotary Nozzle arc options, installation checklist, and spacing recommendations.",
  },
  {
    id: "di-drp-01",
    slug: "di-pc-inline-dripline",
    name: "DI-Flow PC Inline Dripline",
    categorySlug: "drip-systems",
    categoryName: "Drip Irrigation Systems",
    shortDescription:
      "Pressure-compensating drip tubing ensuring uniform emitter output across undulating agricultural and landscape terrain.",
    overview:
      "Built for orchards, row crops, and dense shrub beds, the DI-Flow PC Inline Dripline integrates precision labyrinth emitters inside UV-stabilized polyethylene tubing for direct root-zone delivery.",
    image: "/images/products/drip-systems.jpg",
    featured: true,
    keyFeatures: [
      "Pressure-compensating diaphragm maintains even flow along long lateral runs",
      "Self-flushing emitter labyrinth resists clogging from fine silt",
      "UV-resistant virgin polyethylene tubing built for exposed or sub-surface layouts",
      "Available in multiple emitter spacings and wall thicknesses",
    ],
    specifications: [
      { label: "Tubing Material", value: "UV-stabilized agricultural-grade polyethylene" },
      { label: "Emitter Type", value: "Pressure-compensating inline cylindrical/flat emitter" },
      { label: "Emitter Spacing", value: "Configurable per crop row or planting density" },
      { label: "Filtration Requirement", value: "Recommended downstream of disc/screen filtration" },
    ],
    applications: [
      "Row crops, vineyards, and orchards",
      "Landscape shrub beds and groundcovers",
      "Greenhouse bench and container irrigation",
    ],
    relatedSlugs: ["di-micro-emitter-manifold", "di-disc-screen-filter", "di-hdpe-manifold-fittings"],
    datasheetSummary:
      "DI-Flow PC Inline Dripline emitter spacing matrix, lateral run guidance, and flush valve layout.",
  },
  {
    id: "di-drp-02",
    slug: "di-micro-emitter-manifold",
    name: "DI-RootZone Micro Emitter Assembly",
    categorySlug: "drip-systems",
    categoryName: "Drip Irrigation Systems",
    shortDescription:
      "Modular multi-outlet drip emitter and micro-sprayer system tailored for nurseries, planters, and tree basins.",
    overview:
      "Designed for targeted watering in uneven container layouts, the DI-RootZone Micro Emitter Assembly pairs barbed micro-tubing with adjustable button drippers and stake assemblies.",
    image: "/images/products/drip-systems.jpg",
    featured: false,
    keyFeatures: [
      "Tool-free barbed insertion into lateral distribution lines",
      "Take-apart emitter cap options for quick inspection and cleaning",
      "Consistent droplet placement directly at plant root collars",
    ],
    specifications: [
      { label: "Connection Interface", value: "Barbed micro-tube and lateral punch fittings" },
      { label: "Discharge Mode", value: "Point-source drip and micro-umbrella options" },
      { label: "UV Stabilization", value: "Protected for outdoor nursery and planter exposure" },
    ],
    applications: [
      "Commercial nurseries and propagation tables",
      "Urban tree pits and rooftop planters",
      "Protected greenhouse cultivation",
    ],
    relatedSlugs: ["di-pc-inline-dripline", "di-disc-screen-filter", "di-smart-wifi-controller"],
    datasheetSummary:
      "DI-RootZone Micro Emitter Assembly component breakdown and emitter placement guide.",
  },
  {
    id: "di-ctl-01",
    slug: "di-smart-wifi-controller",
    name: "DI-ClimaSmart Wi-Fi Controller",
    categorySlug: "controllers",
    categoryName: "Irrigation Controllers",
    shortDescription:
      "Weather-adaptive smart controller adjusting watering schedules automatically from local climate and sensor inputs.",
    overview:
      "The DI-ClimaSmart Wi-Fi Controller centralizes multi-zone irrigation scheduling with remote mobile/cloud management, automated seasonal adjustments, and direct sensor interlocks.",
    image: "/images/products/controllers.jpg",
    featured: true,
    keyFeatures: [
      "Automated evapotranspiration (ET) weather-based schedule scaling",
      "Remote zone monitoring, manual run, and pause via connected app",
      "Modular station expansion for growing landscape or farm zones",
      "Dedicated rain, freeze, and soil moisture sensor terminals",
    ],
    specifications: [
      { label: "Station Capacity", value: "Modular base and expandable zone configurations" },
      { label: "Connectivity", value: "Wi-Fi & local network / remote telemetry options" },
      { label: "Enclosure Rating", value: "Indoor and weather-sealed outdoor cabinet options" },
      { label: "Valve Output", value: "Standard 24V AC solenoid compatibility (configurable)" },
    ],
    applications: [
      "Smart residential and estate landscapes",
      "Commercial office parks and retail plazas",
      "Small-to-mid scale agricultural blocks",
    ],
    relatedSlugs: ["di-central-decoder-controller", "di-rain-soil-sensor-kit", "di-solenoid-control-valve"],
    datasheetSummary:
      "DI-ClimaSmart Wi-Fi Controller wiring architecture, sensor terminals, and scheduling modes.",
  },
  {
    id: "di-ctl-02",
    slug: "di-central-decoder-controller",
    name: "DI-Grid Two-Wire Decoder Controller",
    categorySlug: "controllers",
    categoryName: "Irrigation Controllers",
    shortDescription:
      "Commercial two-wire decoder control platform built for expansive campuses, golf courses, and municipal greenspaces.",
    overview:
      "Built to simplify long-distance field wiring, the DI-Grid Two-Wire Decoder Controller operates dozens of field valves over a single communication cable while reporting live flow diagnostics.",
    image: "/images/products/controllers.jpg",
    featured: false,
    keyFeatures: [
      "Two-wire decoder architecture reduces trenching and copper wire cost",
      "Real-time flow sensing with automated main-line leak shutoff",
      "Surge-protected field communication bus for outdoor reliability",
    ],
    specifications: [
      { label: "Architecture", value: "Two-wire field decoder or conventional hybrid" },
      { label: "Flow Integration", value: "Master valve and flow sensor alarm support" },
      { label: "Cabinet Material", value: "Lockable outdoor weatherproof steel/polymer" },
    ],
    applications: [
      "Golf courses and sports complexes",
      "Municipal parks and highway greenbelts",
      "Large agricultural estates",
    ],
    relatedSlugs: ["di-smart-wifi-controller", "di-lora-telemetry-node", "di-solenoid-control-valve"],
    datasheetSummary:
      "DI-Grid Two-Wire Decoder Controller topology diagram and diagnostic alert workflows.",
  },
  {
    id: "di-vlv-01",
    slug: "di-solenoid-control-valve",
    name: "DI-Hydra Electric Solenoid Valve",
    categorySlug: "valves",
    categoryName: "Valves",
    shortDescription:
      "Glass-filled nylon electric control valve engineered for smooth opening, slow closure, and water-hammer protection.",
    overview:
      "Designed for commercial turf and agricultural manifolds, the DI-Hydra Electric Solenoid Valve features a reinforced diaphragm and manual internal bleed for dependable zone control.",
    image: "/images/products/valves.jpg",
    featured: true,
    keyFeatures: [
      "Slow-closing diaphragm geometry minimizes hydraulic surge and pipe hammer",
      "Manual internal and external bleed levers for easy commissioning",
      "Flow-control stem allows precise downstream throttling",
      "Captive solenoid plunger prevents lost parts during service",
    ],
    specifications: [
      { label: "Body Material", value: "Glass-filled UV-resistant nylon / brass options" },
      { label: "Actuation", value: "24V AC or DC latching solenoid options" },
      { label: "Port Configuration", value: "Globe or angle threaded/flanged sizes (configurable)" },
      { label: "Pressure Rating", value: "Configurable per manifold class" },
    ],
    applications: [
      "Multi-zone turf and landscape manifolds",
      "Drip irrigation sub-main control",
      "Greenhouse irrigation bays",
    ],
    relatedSlugs: ["di-pressure-regulating-valve", "di-smart-wifi-controller", "di-hdpe-manifold-fittings"],
    datasheetSummary:
      "DI-Hydra Electric Solenoid Valve head-loss guidance, solenoid coil options, and maintenance steps.",
  },
  {
    id: "di-vlv-02",
    slug: "di-pressure-regulating-valve",
    name: "DI-ReguFlow Pressure Control Valve",
    categorySlug: "valves",
    categoryName: "Valves",
    shortDescription:
      "Hydraulic pressure-reducing and sustaining valve protecting drip laterals and sprinklers from over-pressurization.",
    overview:
      "Maintain steady downstream pressure despite upstream pump fluctuations. The DI-ReguFlow Pressure Control Valve safeguards emitters, stabilizes spray uniformity, and reduces water waste.",
    image: "/images/products/valves.jpg",
    featured: false,
    keyFeatures: [
      "Accurate pilot-operated pressure stabilization across varying flow rates",
      "Corrosion-resistant internal trim and stainless hardware",
      "Optional solenoid override for combined pressure and flow shutoff",
    ],
    specifications: [
      { label: "Control Function", value: "Pressure reducing, sustaining, or relief configurations" },
      { label: "Connection Type", value: "Threaded or flanged industrial pipeline interfaces" },
      { label: "Calibration", value: "Field-adjustable pilot spring assembly" },
    ],
    applications: [
      "Sloped agricultural fields",
      "Drip irrigation headworks stations",
      "High-pressure municipal supply connections",
    ],
    relatedSlugs: ["di-solenoid-control-valve", "di-pc-inline-dripline", "di-multistage-booster-pump"],
    datasheetSummary:
      "DI-ReguFlow Pressure Control Valve pilot calibration guide and installation orientation.",
  },
  {
    id: "di-flt-01",
    slug: "di-disc-screen-filter",
    name: "DI-Shield Disc & Screen Filter",
    categorySlug: "filters",
    categoryName: "Filters",
    shortDescription:
      "High-capacity modular disc and stainless screen filtration unit protecting micro-irrigation and drip networks.",
    overview:
      "Clean water is essential for drip longevity. The DI-Shield Disc & Screen Filter captures organic algae and fine mineral sediment using deep-grooved polymer discs or reinforced stainless mesh.",
    image: "/images/products/filters.jpg",
    featured: true,
    keyFeatures: [
      "Tool-free stainless clamp ring for fast cartridge inspection",
      "High dirt-holding capacity across depth-filtration disc stacks",
      "Integrated pressure-gauge ports for monitoring differential pressure",
      "Chemical-resistant polymer housing suited for fertigation setups",
    ],
    specifications: [
      { label: "Filtration Media", value: "Grooved polymer discs or stainless steel screen" },
      { label: "Mesh / Micron Grade", value: "Configurable filtration grades per emitter spec" },
      { label: "Housing Material", value: "Reinforced engineering polypropylene" },
      { label: "Flushing", value: "Manual flush port or automated backwash manifold options" },
    ],
    applications: [
      "Agricultural drip headworks",
      "Greenhouse fertigation lines",
      "Landscape micro-irrigation zones",
    ],
    relatedSlugs: ["di-hydrocyclone-separator", "di-pc-inline-dripline", "di-multistage-booster-pump"],
    datasheetSummary:
      "DI-Shield Disc & Screen Filter micron selection chart and flushing intervals.",
  },
  {
    id: "di-flt-02",
    slug: "di-hydrocyclone-separator",
    name: "DI-Vortex Hydrocyclone Sand Separator",
    categorySlug: "filters",
    categoryName: "Filters",
    shortDescription:
      "Centrifugal sand and heavy-particle separator designed as primary pre-filtration for borewells and surface intakes.",
    overview:
      "Before water reaches secondary disc or media filters, the DI-Vortex Hydrocyclone Sand Separator spins out heavy sand and grit into an easily purged collection chamber.",
    image: "/images/products/filters.jpg",
    featured: false,
    keyFeatures: [
      "Zero moving parts for minimal mechanical wear",
      "Continuous centrifugal separation under steady flow",
      "Bottom purge valve for rapid sediment discharge",
    ],
    specifications: [
      { label: "Separation Principle", value: "Centrifugal vortex density separation" },
      { label: "Construction", value: "Coated carbon steel or heavy-duty polymer variants" },
      { label: "Inlet / Outlet", value: "Flanged or grooved manifold connections" },
    ],
    applications: [
      "Deep borewell and river water intakes",
      "Large farm pump stations",
      "Primary pre-filtration ahead of disc filters",
    ],
    relatedSlugs: ["di-disc-screen-filter", "di-agricultural-transfer-pump", "di-hdpe-manifold-fittings"],
    datasheetSummary:
      "DI-Vortex Hydrocyclone Sand Separator sizing considerations and purge setup.",
  },
  {
    id: "di-pmp-01",
    slug: "di-multistage-booster-pump",
    name: "DI-Boost Vertical Multistage Pump",
    categorySlug: "pumps",
    categoryName: "Pumps",
    shortDescription:
      "High-efficiency stainless steel multistage centrifugal pump engineered for steady irrigation pressure delivery.",
    overview:
      "Designed for variable-demand irrigation networks, the DI-Boost Vertical Multistage Pump combines quiet operation with corrosion-resistant hydraulic stages and VFD compatibility.",
    image: "/images/products/pumps.jpg",
    featured: true,
    keyFeatures: [
      "Inline suction and discharge ports simplify compact pump-house piping",
      "Stainless steel impellers and chambers resist wear and corrosion",
      "Compatible with variable frequency drives (VFD) for energy-saving pressure control",
      "Cartridge mechanical seal enables straightforward servicing",
    ],
    specifications: [
      { label: "Pump Architecture", value: "Vertical multistage centrifugal" },
      { label: "Wetted Components", value: "Stainless steel hydraulic stack" },
      { label: "Drive Compatibility", value: "Fixed-speed or VFD constant-pressure ready" },
      { label: "Head & Flow", value: "Selected and configured to match site hydraulic curve" },
    ],
    applications: [
      "Commercial landscape booster stations",
      "Golf course and sports turf pumping",
      "Protected greenhouse misting & drip zones",
    ],
    relatedSlugs: ["di-agricultural-transfer-pump", "di-pressure-regulating-valve", "di-disc-screen-filter"],
    datasheetSummary:
      "DI-Boost Vertical Multistage Pump hydraulic selection checklist and VFD integration guide.",
  },
  {
    id: "di-pmp-02",
    slug: "di-agricultural-transfer-pump",
    name: "DI-AgriFlow Centrifugal Pump Unit",
    categorySlug: "pumps",
    categoryName: "Pumps",
    shortDescription:
      "Rugged end-suction centrifugal pump built for high-volume agricultural water transfer and sprinkler mainlines.",
    overview:
      "Engineered for continuous agricultural duty, the DI-AgriFlow Centrifugal Pump Unit delivers dependable flow from reservoirs, canals, and storage tanks into field distribution networks.",
    image: "/images/products/pumps.jpg",
    featured: false,
    keyFeatures: [
      "Back pull-out design allows impeller inspection without disturbing piping",
      "Heavy-duty bearing frame built for continuous field seasons",
      "Protective epoxy coating resists outdoor weathering",
    ],
    specifications: [
      { label: "Pump Type", value: "Horizontal end-suction centrifugal" },
      { label: "Mounting", value: "Electric motor skid or engine-coupled options" },
      { label: "Flange Standard", value: "Configurable industrial flange standards" },
    ],
    applications: [
      "Open-field sprinkler and rain-gun networks",
      "Reservoir-to-block agricultural water transfer",
      "Large estate irrigation stations",
    ],
    relatedSlugs: ["di-multistage-booster-pump", "di-hydrocyclone-separator", "di-hdpe-manifold-fittings"],
    datasheetSummary:
      "DI-AgriFlow Centrifugal Pump Unit suction layout guidelines and NPSH checklist.",
  },
  {
    id: "di-pip-01",
    slug: "di-hdpe-manifold-fittings",
    name: "DI-Lock HDPE & Compression Fittings",
    categorySlug: "pipes-fittings",
    categoryName: "Pipes and Fittings",
    shortDescription:
      "Leak-resistant compression elbows, tees, clamp saddles, and HDPE piping components for field mainlines.",
    overview:
      "Built for fast field assembly without specialized fusion rigs, DI-Lock HDPE & Compression Fittings provide secure mechanical joints across agricultural and turf distribution networks.",
    image: "/images/products/pipes-fittings.jpg",
    featured: true,
    keyFeatures: [
      "Captive grip rings prevent pipe pull-out under pressure surges",
      "Elastomeric O-ring seals ensure watertight connections",
      "UV-stabilized virgin polypropylene resists sun embrittlement",
    ],
    specifications: [
      { label: "Material", value: "High-grade UV-stabilized polypropylene & HDPE pipe" },
      { label: "Fitting Types", value: "Couplers, 90° elbows, tees, reducers, and clamp saddles" },
      { label: "Diameter Range", value: "Configurable metric and imperial pipeline sizes" },
    ],
    applications: [
      "Mainline and sub-main distribution trenches",
      "Drip header manifolds",
      "Pump and filtration station connections",
    ],
    relatedSlugs: ["di-pvc-riser-manifold", "di-solenoid-control-valve", "di-pc-inline-dripline"],
    datasheetSummary:
      "DI-Lock HDPE & Compression Fittings dimensional overview and assembly torque guide.",
  },
  {
    id: "di-pip-02",
    slug: "di-pvc-riser-manifold",
    name: "DI-Flex Swing Joint & Manifold Kit",
    categorySlug: "pipes-fittings",
    categoryName: "Pipes and Fittings",
    shortDescription:
      "Articulated swing joints and pre-assembled O-ring valve manifolds protecting sprinkler heads from ground traffic.",
    overview:
      "Protect underground lateral pipes from mower and maintenance vehicle impacts. DI-Flex Swing Joints absorb vertical loads while allowing exact sprinkler elevation alignment.",
    image: "/images/products/pipes-fittings.jpg",
    featured: false,
    keyFeatures: [
      "Swivel elbows cushion sprinklers against surface compaction and impact",
      "Pre-threaded O-ring manifold tees enable fast tool-free valve swaps",
      "Reduces lateral pipe stress during soil settling",
    ],
    specifications: [
      { label: "Assembly Type", value: "Articulated swing pipe/joint & modular manifold" },
      { label: "Seal Type", value: "EPDM O-ring union connections" },
      { label: "Thread Options", value: "Configurable male/female inlet and outlet threads" },
    ],
    applications: [
      "Turf rotor and spray head installations",
      "Valve box manifold assemblies",
      "Sports field perimeter irrigation",
    ],
    relatedSlugs: ["di-hdpe-manifold-fittings", "di-pro-rotor-series", "di-solenoid-control-valve"],
    datasheetSummary:
      "DI-Flex Swing Joint & Manifold Kit installation depth and valve box layout guide.",
  },
  {
    id: "di-sns-01",
    slug: "di-rain-soil-sensor-kit",
    name: "DI-Sense Soil Moisture & Rain Suite",
    categorySlug: "sensors-automation",
    categoryName: "Sensors and Automation",
    shortDescription:
      "Precision root-zone soil moisture probe paired with an automated rain-shutoff sensor to eliminate unnecessary watering.",
    overview:
      "Stop watering on schedule alone. The DI-Sense Soil Moisture & Rain Suite reads actual soil volumetric moisture and rainfall events to pause irrigation cycles whenever water is already sufficient.",
    image: "/images/products/sensors-automation.jpg",
    featured: true,
    keyFeatures: [
      "Real-time root-zone moisture thresholding prevents over-irrigation",
      "Rapid-response hygroscopic/tipping rain sensor halts active cycles during rainfall",
      "Wired and wireless interface options compatible with smart controllers",
    ],
    specifications: [
      { label: "Sensing Metrics", value: "Root-zone moisture status, rainfall, and optional freeze" },
      { label: "Signal Output", value: "Dry-contact switch or digital controller bus" },
      { label: "Probe Construction", value: "Sealed stainless electrodes for buried longevity" },
    ],
    applications: [
      "Water-conscious commercial and residential landscapes",
      "High-value orchards and specialty crops",
      "Municipal water conservation programs",
    ],
    relatedSlugs: ["di-lora-telemetry-node", "di-smart-wifi-controller", "di-pc-inline-dripline"],
    datasheetSummary:
      "DI-Sense Soil Moisture & Rain Suite burial depth, threshold tuning, and controller pairing.",
  },
  {
    id: "di-sns-02",
    slug: "di-lora-telemetry-node",
    name: "DI-Telemetry Wireless Field Node",
    categorySlug: "sensors-automation",
    categoryName: "Sensors and Automation",
    shortDescription:
      "Long-range low-power wireless telemetry node connecting remote valves, flow meters, and pressure sensors to central control.",
    overview:
      "Eliminate long trenching runs across sprawling farms and estates. The DI-Telemetry Wireless Field Node relays live pipeline pressure, flow totals, and valve actuation commands over long-range wireless links.",
    image: "/images/products/sensors-automation.jpg",
    featured: false,
    keyFeatures: [
      "Solar-assisted battery architecture for off-grid field blocks",
      "Monitors pulse flow meters and line pressure transducers in real time",
      "Triggers automated alerts on unexpected pressure drops or line breaks",
    ],
    specifications: [
      { label: "Communication", value: "Long-range sub-GHz wireless telemetry (region-configured)" },
      { label: "Power Options", value: "Solar panel + rechargeable battery pack" },
      { label: "Enclosure", value: "Weather-sealed IP-rated field housing" },
    ],
    applications: [
      "Expansive agricultural farms and orchards",
      "Remote pump and reservoir monitoring",
      "Multi-block golf and campus estates",
    ],
    relatedSlugs: ["di-rain-soil-sensor-kit", "di-central-decoder-controller", "di-multistage-booster-pump"],
    datasheetSummary:
      "DI-Telemetry Wireless Field Node gateway topology, sensor inputs, and power planning.",
  },
];

interface CatalogSeed {
  slug: string;
  name: string;
  categorySlug: string;
  shortDescription: string;
}

const catalogSeeds: CatalogSeed[] = [
  {
    slug: "bubblers-and-micro-sprays",
    name: "Bubblers & Micro-Sprays",
    categorySlug: "sprinklers",
    shortDescription: "Targeted root-basin bubblers and gentle micro-spray emitters for shrubs, trees, and landscape beds.",
  },
  {
    slug: "rotary-nozzles",
    name: "Rotary Nozzles",
    categorySlug: "sprinklers",
    shortDescription: "Multi-stream rotary nozzles delivering uniform low-precipitation water application.",
  },
  {
    slug: "rotors",
    name: "ROTORS",
    categorySlug: "sprinklers",
    shortDescription: "Pop-up gear-driven turf rotors engineered for medium-to-large lawns, sports fields, and parks.",
  },
  {
    slug: "mp-rotator",
    name: "MP ROTATOR",
    categorySlug: "sprinklers",
    shortDescription: "High-efficiency multi-trajectory rotating streams engineered to minimize runoff and wind drift.",
  },
  {
    slug: "nozzles",
    name: "NOZZLES",
    categorySlug: "sprinklers",
    shortDescription: "Fixed, adjustable, and strip-pattern precision spray nozzles for custom landscape zones.",
  },
  {
    slug: "spray-bodies",
    name: "SPRAY BODIES",
    categorySlug: "sprinklers",
    shortDescription: "Durable pop-up spray head bodies with wiper seals and optional pressure regulation.",
  },
  {
    slug: "st-system",
    name: "ST SYSTEM",
    categorySlug: "sprinklers",
    shortDescription: "Specialized synthetic turf cooling and irrigation sprinkler assembly for athletic fields.",
  },
  {
    slug: "hose-end-sprinklers-and-kits",
    name: "Hose-End Sprinklers & Kits",
    categorySlug: "sprinklers",
    shortDescription: "Portable hose-end sprinklers, stands, and quick-setup field watering kits.",
  },
  {
    slug: "nozzle-model-02",
    name: "Nozzle Model-02",
    categorySlug: "sprinklers",
    shortDescription: "Precision Model-02 irrigation nozzle engineered for consistent throw and droplet uniformity.",
  },
  {
    slug: "drip-distribution",
    name: "Drip Distribution",
    categorySlug: "drip-systems",
    shortDescription: "Complete drip distribution tubing, headers, and lateral networks for agricultural and landscape zones.",
  },
  {
    slug: "control-zone-components",
    name: "Control Zone Components",
    categorySlug: "drip-systems",
    shortDescription: "Pre-configured drip control zone kits combining valve, filter, and pressure regulator.",
  },
  {
    slug: "drip-emission-devices",
    name: "Drip Emission Devices",
    categorySlug: "drip-systems",
    shortDescription: "Point-source drippers, button emitters, and multi-outlet manifolds for targeted root hydration.",
  },
  {
    slug: "drip-tools-and-accessories",
    name: "Drip Tools & Accessories",
    categorySlug: "drip-systems",
    shortDescription: "Hole punches, goof plugs, stakes, couplers, and field service accessories for drip laterals.",
  },
  {
    slug: "dripline",
    name: "Dripline",
    categorySlug: "drip-systems",
    shortDescription: "Inline emitter dripline tubing designed for surface and sub-surface landscape and crop rows.",
  },
  {
    slug: "micro-irrigation",
    name: "MICRO IRRIGATION",
    categorySlug: "drip-systems",
    shortDescription: "Low-volume micro-irrigation emitters, foggers, and micro-sprayers for nurseries and orchards.",
  },
  {
    slug: "brass-valves",
    name: "Brass Valves",
    categorySlug: "valves",
    shortDescription: "Heavy-duty brass irrigation control and isolation valves for high-durability manifolds.",
  },
  {
    slug: "valves-series",
    name: "VALVES",
    categorySlug: "valves",
    shortDescription: "Electric solenoid, hydraulic, and check valves for residential, commercial, and agricultural zones.",
  },
  {
    slug: "quick-couplers",
    name: "Quick Couplers",
    categorySlug: "valves",
    shortDescription: "Heavy-duty quick coupler valves and keys providing instant pressurized water access across turf.",
  },
  {
    slug: "valve-boxes",
    name: "Valve Boxes",
    categorySlug: "valves",
    shortDescription: "Reinforced underground valve boxes and lids protecting manifolds and field connections.",
  },
  {
    slug: "valve-accessories",
    name: "Valve Accessories",
    categorySlug: "valves",
    shortDescription: "Solenoid coils, pressure regulators, manifold fittings, and valve service kits.",
  },
  {
    slug: "controllers-line",
    name: "Controllers",
    categorySlug: "controllers",
    shortDescription: "Automated multi-station irrigation controllers for residential, commercial, and farm scheduling.",
  },
  {
    slug: "hydrawise-controllers",
    name: "HYDRAWISE CONTROLLERS",
    categorySlug: "controllers",
    shortDescription: "Cloud-connected Hydrawise smart irrigation controllers with predictive weather adjustments.",
  },
  {
    slug: "two-wire-controllers",
    name: "Two-Wire Controllers",
    categorySlug: "controllers",
    shortDescription: "Two-wire decoder controller systems engineered for expansive commercial and golf installations.",
  },
  {
    slug: "battery-operated-controllers",
    name: "Battery Operated Controllers",
    categorySlug: "controllers",
    shortDescription: "Waterproof DC latching battery controllers for remote zones without AC power.",
  },
  {
    slug: "traditional-controllers",
    name: "Traditional Controllers",
    categorySlug: "controllers",
    shortDescription: "Dependable dial and digital station timers built for straightforward daily irrigation control.",
  },
  {
    slug: "central-control-water-mgmt",
    name: "Central Control / Water Mgmt",
    categorySlug: "controllers",
    shortDescription: "Centralized multi-site irrigation management platforms for campuses, parks, and estates.",
  },
  {
    slug: "water-management-software",
    name: "WATER MANAGEMENT SOFTWARE",
    categorySlug: "controllers",
    shortDescription: "Irrigation monitoring, scheduling, and flow-reporting software for smart water stewardship.",
  },
  {
    slug: "filters-and-filtration",
    name: "Filters & Filtration",
    categorySlug: "filters",
    shortDescription: "Screen, disc, media, and sand-separator filtration systems protecting downstream emitters.",
  },
  {
    slug: "drainage",
    name: "Drainage",
    categorySlug: "filters",
    shortDescription: "Landscape and turf surface/sub-surface drainage grates, basins, and water routing assemblies.",
  },
  {
    slug: "pumps-and-pump-stations",
    name: "Pumps & Pump Stations",
    categorySlug: "pumps",
    shortDescription: "Pre-packaged booster pump stations and agricultural pumping units for steady operating pressure.",
  },
  {
    slug: "threaded-pump-connector-type-c",
    name: "Threaded Pump Connector (Type-C)",
    categorySlug: "pumps",
    shortDescription: "Precision Type-C threaded pump connector engineered for quick, leak-free mainline coupling.",
  },
  {
    slug: "threaded-pump-connector-assy",
    name: "Threaded Pump Connector (Assy)",
    categorySlug: "pumps",
    shortDescription: "Complete threaded pump connector assembly ready for field pump station installation.",
  },
  {
    slug: "pipes",
    name: "Pipes",
    categorySlug: "pipes-fittings",
    shortDescription: "Agricultural and landscape HDPE, PVC, and lateral irrigation pipes for mainline distribution.",
  },
  {
    slug: "foot-batten-adaptor-ms-saddle",
    name: "Foot Batten Adaptor with M.S. Saddle",
    categorySlug: "pipes-fittings",
    shortDescription: "Heavy-duty foot batten riser adaptor paired with M.S. saddle clamp for field sprinkler stability.",
  },
  {
    slug: "coupled-bend-type-c",
    name: "Coupled Bend (Type-C)",
    categorySlug: "pipes-fittings",
    shortDescription: "Type-C quick-coupled pipe bend allowing rapid directional routing in portable sprinkler lines.",
  },
  {
    slug: "coupled-bend-assy",
    name: "Coupled Bend (Assy)",
    categorySlug: "pipes-fittings",
    shortDescription: "Complete coupled bend assembly with sealing gasket and latch mechanism.",
  },
  {
    slug: "end-cap",
    name: "End Cap",
    categorySlug: "pipes-fittings",
    shortDescription: "Heavy-duty mainline and lateral end cap for secure line termination and flushing access.",
  },
  {
    slug: "coupled-tee",
    name: "Coupled Tee",
    categorySlug: "pipes-fittings",
    shortDescription: "Quick-coupled tee fitting for branching portable and semi-permanent irrigation pipelines.",
  },
  {
    slug: "tools",
    name: "TOOLS",
    categorySlug: "pipes-fittings",
    shortDescription: "Specialized installation wrenches, rotor adjustment keys, pipe cutters, and drip punch tools.",
  },
  {
    slug: "remotes",
    name: "REMOTES",
    categorySlug: "sensors-automation",
    shortDescription: "Handheld wireless field remotes for contractor testing, commissioning, and manual zone activation.",
  },
  {
    slug: "sensors-and-meters",
    name: "Sensors & Meters",
    categorySlug: "sensors-automation",
    shortDescription: "Integrated weather, soil moisture, rain, and flow measurement instrumentation.",
  },
  {
    slug: "sensors",
    name: "SENSORS",
    categorySlug: "sensors-automation",
    shortDescription: "Rain, freeze, wind, and soil sensors designed to halt unnecessary irrigation cycles.",
  },
  {
    slug: "connected-devices",
    name: "Connected Devices",
    categorySlug: "sensors-automation",
    shortDescription: "Wi-Fi modules, cellular gateways, and wireless sensor links for smart irrigation control.",
  },
  {
    slug: "flow-sensors-and-water-meters",
    name: "Flow Sensors & Water Meters",
    categorySlug: "sensors-automation",
    shortDescription: "Inline flow sensors and water meters providing real-time usage tracking and leak protection.",
  },
  {
    slug: "accessories",
    name: "ACCESSORIES",
    categorySlug: "sensors-automation",
    shortDescription: "Electrical wire connectors, surge arrestors, decoders, and system maintenance accessories.",
  },
  {
    slug: "discontinued-models",
    name: "DISCONTINUED MODELS",
    categorySlug: "sensors-automation",
    shortDescription: "Reference and replacement support for legacy irrigation models and spare component matching.",
  },
];

const catalogProducts: Product[] = catalogSeeds.map((seed, idx) => ({
  id: `di-cat-${String(idx + 1).padStart(2, "0")}`,
  slug: seed.slug,
  name: seed.name,
  categorySlug: seed.categorySlug,
  categoryName: categoryNameMap[seed.categorySlug] || "Irrigation Products",
  shortDescription: seed.shortDescription,
  overview: `${seed.name} is supplied by Design Irrigation as part of our ${
    categoryNameMap[seed.categorySlug] || "irrigation"
  } product portfolio. Contact our counter sales and technical team for compatible sizing, spares, and project-ready supply.`,
  image:
    categoryImageMap[seed.categorySlug] || "/images/products/sprinklers.jpg",
  featured: false,
  keyFeatures: [
    "Supplied for agricultural, commercial turf, and landscape applications",
    "Compatible with standard Design Irrigation hydraulic and control networks",
    "Available for counter supply as well as complete field installation",
  ],
  specifications: [
    {
      label: "Product Category",
      value: categoryNameMap[seed.categorySlug] || "Irrigation Hardware",
    },
    {
      label: "Sizing & Variants",
      value: "Multiple diameters, ratings, and configurations available on request",
    },
    {
      label: "Supply Mode",
      value: "Counter sale & project installation support",
    },
  ],
  applications: [
    "Agricultural & plantation irrigation",
    "Commercial landscapes & IT campuses",
    "Residential lawns, gardens & sports turf",
  ],
  relatedSlugs: coreProducts
    .filter((p) => p.categorySlug === seed.categorySlug)
    .map((p) => p.slug)
    .slice(0, 3),
  datasheetSummary: `${seed.name} product overview and enquiry reference from Design Irrigation.`,
}));

export const products: Product[] = [...coreProducts, ...catalogProducts];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
