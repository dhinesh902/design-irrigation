export type ProjectSector =
  | "IT & Corporate"
  | "Textiles & Apparel"
  | "Education"
  | "Industrial & Power"
  | "Healthcare & Hospitality"
  | "Residences & Estates"
  | "Civic, Parks & Defense";

export interface ProjectItem {
  id: number;
  slug: string;
  name: string;
  location: string;
  sector: ProjectSector;
  image: string;
  gallery: string[];
  summary: string;
  systemArchitecture: string;
  installationScope: string[];
  year?: string;
  featured?: boolean;
}

export const projectSectors: ProjectSector[] = [
  "IT & Corporate",
  "Textiles & Apparel",
  "Education",
  "Industrial & Power",
  "Healthcare & Hospitality",
  "Residences & Estates",
  "Civic, Parks & Defense",
];

const sectorImagePools: Record<ProjectSector, string[]> = {
  "IT & Corporate": [
    "/images/industries/commercial.jpg",
    "/images/solutions/smart-systems.jpg",
    "/images/solutions/landscape.jpg",
  ],
  "Textiles & Apparel": [
    "/images/solutions/water-management.jpg",
    "/images/about-engineering.jpg",
    "/images/solutions/agricultural.jpg",
  ],
  Education: [
    "/images/industries/sports.jpg",
    "/images/solutions/landscape.jpg",
    "/images/cta-landscape.jpg",
  ],
  "Industrial & Power": [
    "/images/products/pumps.jpg",
    "/images/solutions/water-management.jpg",
    "/images/products/filters.jpg",
  ],
  "Healthcare & Hospitality": [
    "/images/solutions/landscape.jpg",
    "/images/industries/commercial.jpg",
    "/images/industries/greenhouses.jpg",
  ],
  "Residences & Estates": [
    "/images/industries/residential.jpg",
    "/images/solutions/drip.jpg",
    "/images/industries/agriculture.jpg",
  ],
  "Civic, Parks & Defense": [
    "/images/industries/golf.jpg",
    "/images/industries/sports.jpg",
    "/images/cta-landscape.jpg",
  ],
};

function assignImage(sector: ProjectSector, index: number): string {
  const pool = sectorImagePools[sector];
  return pool[index % pool.length];
}

function buildGallery(sector: ProjectSector, index: number): string[] {
  const pool = sectorImagePools[sector];
  return [
    pool[index % pool.length],
    pool[(index + 1) % pool.length],
    pool[(index + 2) % pool.length],
  ];
}

function slugifyProject(id: number, name: string): string {
  const clean = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${id}-${clean}`;
}

const sectorProjectProfiles: Record<
  ProjectSector,
  {
    architecture: string;
    summaryTemplate: (name: string, location: string) => string;
    installationScope: string[];
  }
> = {
  "IT & Corporate": {
    architecture: "Automated Multi-Zone Landscape & Smart Central Control",
    summaryTemplate: (name, location) =>
      `Automated campus lawn, avenue tree, and courtyard irrigation engineered for ${name} in ${location}.`,
    installationScope: [
      "Full campus landscape water audit and CAD hydraulic zoning layout",
      "Rain Bird weather-sensing controller and solenoid valve manifold setup",
      "Low-profile pop-up rotary sprinkler and subsurface drip lateral trenching",
      "Pressure calibration, schedule programming, and maintenance handover",
    ],
  },
  "Textiles & Apparel": {
    architecture: "Industrial Campus Grounds & Greenbelt Sprinkler Network",
    summaryTemplate: (name, location) =>
      `High-durability greenbelt irrigation and pumping infrastructure commissioned for ${name}, ${location}.`,
    installationScope: [
      "Facility site survey across industrial perimeter lawns and buffers",
      "Filtration headworks, pressure-regulating valves, and mainline HDPE piping",
      "Automated rotor zones scheduled around plant utility shifts",
      "Hydraulic flow testing and operator training for estate teams",
    ],
  },
  Education: {
    architecture: "Institution Campus Turf, Playfields & Botanical Grounds",
    summaryTemplate: (name, location) =>
      `Turnkey turf and campus garden irrigation designed for reliable low-maintenance operation at ${name}, ${location}.`,
    installationScope: [
      "Playfield and quadrangle zoning to eliminate dry patches and runoff",
      "Heavy-duty gear-driven rotors with safety rubber-cover turf caps",
      "Timed solenoid stations optimizing overnight campus watering windows",
      "Commissioning inspection and seasonal nozzle alignment walkthrough",
    ],
  },
  "Industrial & Power": {
    architecture: "Heavy-Duty Transfer Pumping, Filtration & Dust Suppression Greens",
    summaryTemplate: (name, location) =>
      `Turnkey water distribution, filtration headworks, and landscaped utility zone irrigation for ${name} in ${location}.`,
    installationScope: [
      "Source pump intake assessment and hydrocyclone grit separation sizing",
      "High-pressure mainline trenching with pressure-control valve assemblies",
      "Automated greenbelt sprinkler coverage across industrial campus zones",
      "Commissioning diagnostics, valve timing, and lifecycle support",
    ],
  },
  "Healthcare & Hospitality": {
    architecture: "Quiet Matched-Precipitation Turf & Ornamental Garden Micro-Drip",
    summaryTemplate: (name, location) =>
      `Whisper-quiet landscape rotors and hidden root-zone drip networks installed for ${name} in ${location}.`,
    installationScope: [
      "Micro-climate zoning separating ornamental beds from open lawn turf",
      "Inline pressure-compensating driplines along walkways and courtyards",
      "Weather-adaptive smart controller eliminating daytime overspray",
      "Aesthetic flush-grade finishing and hospitality maintenance training",
    ],
  },
  "Residences & Estates": {
    architecture: "Precision Orchard Drip & Private Estate Garden Automation",
    summaryTemplate: (name, location) =>
      `Custom automated drip and lawn sprinkler system engineered for ${name} in ${location}.`,
    installationScope: [
      "Topographic elevation check across garden lawns and plantation blocks",
      "Inline pressure-compensating drip and micro-emitter assembly layout",
      "Smart timer zoning with rain shutoff for effortless water savings",
      "Complete installation, pressure check, and homeowner walkthrough",
    ],
  },
  "Civic, Parks & Defense": {
    architecture: "Large-Scale Central Decoder Turf & Civic Park Distribution",
    summaryTemplate: (name, location) =>
      `Large-area public turf, parade ground, and civic green irrigation executed for ${name} in ${location}.`,
    installationScope: [
      "Master hydraulic network layout across expansive civic turf zones",
      "Two-wire decoder control and robust booster pump station commissioning",
      "Matched-precipitation sprinklers engineered for wind resilience",
      "Comprehensive coverage testing and long-term maintenance documentation",
    ],
  },
};

const rawProjects: Omit<
  ProjectItem,
  | "slug"
  | "image"
  | "gallery"
  | "summary"
  | "systemArchitecture"
  | "installationScope"
>[] = [
  {
    id: 1,
    name: "MCR TEXTILES.",
    location: "Erode",
    sector: "Textiles & Apparel",
  },
  {
    id: 2,
    name: "Wipro Technologies",
    location: "Coimbatore",
    sector: "IT & Corporate",
    featured: true,
  },
  {
    id: 3,
    name: "PavaiVaram Educational Trust",
    location: "Rasi Puram, Nammakkal",
    sector: "Education",
    year: "2013",
  },
  {
    id: 4,
    name: "Lacs 81 Parkaer Estate And Holding (P) Ltd",
    location: "Salem",
    sector: "Residences & Estates",
  },
  {
    id: 5,
    name: "Vindhaa Hi-tech",
    location: "Salem",
    sector: "IT & Corporate",
  },
  {
    id: 6,
    name: "Rajasekar Spin Tex",
    location: "Raja palayam.",
    sector: "Textiles & Apparel",
  },
  {
    id: 7,
    name: "Chamundi Food Product",
    location: "Vellakoil",
    sector: "Industrial & Power",
  },
  {
    id: 8,
    name: "Mr. Periyannan",
    location: "Erode",
    sector: "Residences & Estates",
    year: "2012",
  },
  {
    id: 9,
    name: "Mr. Vishnu",
    location: "Salem",
    sector: "Residences & Estates",
  },
  {
    id: 10,
    name: "Arun Farm House",
    location: "Karur",
    sector: "Residences & Estates",
  },
  {
    id: 11,
    name: "Sakthi Nursing Home",
    location: "Erode",
    sector: "Healthcare & Hospitality",
  },
  {
    id: 12,
    name: "Mr. Utthamaraj",
    location: "Coimbatore",
    sector: "Residences & Estates",
  },
  {
    id: 13,
    name: "Rohini Textiles",
    location: "Tiruppur",
    sector: "Textiles & Apparel",
  },
  {
    id: 14,
    name: "Dhanalakshmi Engineering College",
    location: "Trichy",
    sector: "Education",
  },
  {
    id: 15,
    name: "R.K. Residence",
    location: "Tiruppur",
    sector: "Residences & Estates",
  },
  {
    id: 16,
    name: "Shri Siddhi Vinayaga Tex India Private Limited",
    location: "Dindigul",
    sector: "Textiles & Apparel",
  },
  {
    id: 17,
    name: "Aban Power Company Ltd",
    location: "Tanjore",
    sector: "Industrial & Power",
  },
  {
    id: 18,
    name: "NLC TEX",
    location: "Erode",
    sector: "Textiles & Apparel",
  },
  {
    id: 19,
    name: "Nethaji Apparel Park",
    location: "Tirupur",
    sector: "Textiles & Apparel",
  },
  {
    id: 20,
    name: "STEM Paris",
    location: "Erode",
    sector: "Industrial & Power",
  },
  {
    id: 21,
    name: "Lapsi Foods",
    location: "Namakkal",
    sector: "Industrial & Power",
  },
  {
    id: 22,
    name: "Orchid Health Care",
    location: "Chennai",
    sector: "Healthcare & Hospitality",
  },
  {
    id: 23,
    name: "Hindustan Service Center",
    location: "Bangalore",
    sector: "Industrial & Power",
  },
  {
    id: 24,
    name: "KKSK Leather Pvt Ltd",
    location: "Erode",
    sector: "Industrial & Power",
  },
  {
    id: 25,
    name: "Mani Residence",
    location: "Coimbatore",
    sector: "Residences & Estates",
  },
  {
    id: 26,
    name: "ARUN TEXTILES (P) LTD",
    location: "Karur",
    sector: "Textiles & Apparel",
  },
  {
    id: 27,
    name: "KSR Institution",
    location: "Tiruchengode",
    sector: "Education",
  },
  {
    id: 28,
    name: "Lakshmi Machine Works Limited (LMW)",
    location: "Coimbatore",
    sector: "Industrial & Power",
    featured: true,
  },
  {
    id: 29,
    name: "AMUDHAM DAIRY (Taste me milk)",
    location: "Bhavam",
    sector: "Industrial & Power",
  },
  {
    id: 30,
    name: "AD Textiles",
    location: "Karur",
    sector: "Textiles & Apparel",
  },
  {
    id: 31,
    name: "KC. Mick Residence",
    location: "Oddanchatram",
    sector: "Residences & Estates",
  },
  {
    id: 32,
    name: "Velammal Vidyalaya CBSE School",
    location: "Erode",
    sector: "Education",
  },
  {
    id: 33,
    name: "KKP Resin",
    location: "Namakkal",
    sector: "Industrial & Power",
  },
  {
    id: 34,
    name: "PC Motors",
    location: "Erode",
    sector: "Industrial & Power",
  },
  {
    id: 35,
    name: "Shri Vasavi Mithra Mahal",
    location: "Coimbatore",
    sector: "Healthcare & Hospitality",
  },
  {
    id: 36,
    name: "R Uthamaraj Real Estate",
    location: "Coimbatore",
    sector: "Residences & Estates",
  },
  {
    id: 37,
    name: "Hothur Steels",
    location: "Bellari",
    sector: "Industrial & Power",
  },
  {
    id: 38,
    name: "SS Hospital Residence",
    location: "Tiruvannamalai",
    sector: "Healthcare & Hospitality",
  },
  {
    id: 39,
    name: "Sri Ram Promoters",
    location: "Coimbatore",
    sector: "Residences & Estates",
  },
  {
    id: 40,
    name: "Saint-Gobain",
    location: "Palapa de",
    sector: "Industrial & Power",
  },
  {
    id: 41,
    name: "Karur Textile Park Ltd",
    location: "Karur",
    sector: "Textiles & Apparel",
  },
  {
    id: 42,
    name: "Gitam University",
    location: "Vizag",
    sector: "Education",
    featured: true,
  },
  {
    id: 43,
    name: "Mohammed Rafi Residence",
    location: "Gobi",
    sector: "Residences & Estates",
  },
  {
    id: 44,
    name: "Seforge Suzlon",
    location: "Coimbatore",
    sector: "Industrial & Power",
  },
  {
    id: 45,
    name: "Hotel Le Temps Fort",
    location: "Trichy",
    sector: "Healthcare & Hospitality",
  },
  {
    id: 46,
    name: "Hallmark Business School",
    location: "Trichy",
    sector: "Education",
  },
  {
    id: 47,
    name: "Sri Nachammal Vidyavani",
    location: "Avinashi",
    sector: "Education",
  },
  {
    id: 48,
    name: "Sun Tec-LS JUL",
    location: "Thiruvananthapuram",
    sector: "IT & Corporate",
  },
  {
    id: 49,
    name: "SNS Engineering College",
    location: "Coimbatore",
    sector: "Education",
  },
  {
    id: 50,
    name: "Kathiravan Residence",
    location: "Coimbatore",
    sector: "Residences & Estates",
  },
  {
    id: 51,
    name: "Selvas Kids Wear",
    location: "Chennimalai",
    sector: "Textiles & Apparel",
  },
  {
    id: 52,
    name: "SHARP Playschool",
    location: "Coimbatore",
    sector: "Education",
  },
  {
    id: 53,
    name: "Gokul Krishnan",
    location: "Karur",
    sector: "Residences & Estates",
  },
  {
    id: 54,
    name: "Zahoransky Factory",
    location: "Coimbatore",
    sector: "Industrial & Power",
  },
  {
    id: 55,
    name: "KGISL",
    location: "Coimbatore",
    sector: "IT & Corporate",
  },
  {
    id: 56,
    name: "Carlin Point Farm House",
    location: "Chennai",
    sector: "Residences & Estates",
  },
  {
    id: 57,
    name: "Srivari Infrastructure Ltd",
    location: "Coimbatore",
    sector: "Residences & Estates",
  },
  {
    id: 58,
    name: "ATLAS Export",
    location: "Karur",
    sector: "Textiles & Apparel",
  },
  {
    id: 59,
    name: "Jay Jay Mills (India) Private Ltd.",
    location: "Perundurai",
    sector: "Textiles & Apparel",
  },
  {
    id: 60,
    name: "Shri Senthur Textile Mills",
    location: "Veppadai",
    sector: "Textiles & Apparel",
  },
  {
    id: 61,
    name: "Asian Fabrics",
    location: "Karur",
    sector: "Textiles & Apparel",
  },
  {
    id: 62,
    name: "NLC",
    location: "Neyveli",
    sector: "Industrial & Power",
    featured: true,
  },
  {
    id: 63,
    name: "Childrens Park",
    location: "Karaikudi",
    sector: "Civic, Parks & Defense",
  },
  {
    id: 64,
    name: "KPR Mills",
    location: "Coimbatore",
    sector: "Textiles & Apparel",
  },
  {
    id: 65,
    name: "TCS - Siruseri SIPCOT, Navallur",
    location: "Chennai",
    sector: "IT & Corporate",
    year: "2016",
    featured: true,
  },
  {
    id: 66,
    name: "OTA Office & Training Academy",
    location: "Chennai",
    sector: "Civic, Parks & Defense",
    featured: true,
  },
];

export const projects: ProjectItem[] = rawProjects.map((project, idx) => {
  const profile = sectorProjectProfiles[project.sector];
  return {
    ...project,
    slug: slugifyProject(project.id, project.name),
    image: assignImage(project.sector, idx),
    gallery: buildGallery(project.sector, idx),
    summary: profile.summaryTemplate(project.name, project.location),
    systemArchitecture: profile.architecture,
    installationScope: profile.installationScope,
  };
});

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}
