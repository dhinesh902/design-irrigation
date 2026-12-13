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
  name: string;
  location: string;
  sector: ProjectSector;
  image: string;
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

const rawProjects: Omit<ProjectItem, "image">[] = [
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

export const projects: ProjectItem[] = rawProjects.map((project, idx) => ({
  ...project,
  image: assignImage(project.sector, idx),
}));
