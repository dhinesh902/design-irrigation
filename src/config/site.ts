export interface ConfigurableStat {
  id: string;
  label: string;
  /** Set to a verified integer when available; null falls back to catalog-derived or configurable display */
  value: number | null;
  suffix?: string;
  description: string;
  isConfigured: boolean;
}

export const siteConfig = {
  name: "Design Irrigation",
  legalName: "Design Irrigation",
  tagline: "Smart Irrigation. Sustainable Future.",
  description:
    "Delivering innovative irrigation solutions for agriculture, landscapes, and efficient water management.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://designirrigation.com",
  companyProfile: {
    foundedYear: "2014",
    headquartersRegion: "South India",
    certifications: [] as string[],
  },
  contact: {
    email: "designirrigation123@gmail.com",
    secondaryEmail: "designirrigation66@gmail.com",
    salesEmail: "designirrigation123@gmail.com",
    supportEmail: "designirrigation66@gmail.com",
    phone: "+91 96887 66107",
    secondaryPhone: "+91 88705 74907",
    phones: ["+91 96887 66107", "+91 88705 74907"],
    emails: [
      "designirrigation123@gmail.com",
      "designirrigation66@gmail.com",
    ],
    whatsappNumber: "919688766107",
    whatsappDefaultMessage:
      "Hello Design Irrigation team, I would like to discuss an irrigation project.",
    address: {
      line1: "10/19, Iswaraya Hotel Opp, Brough Road",
      line2: "Erode, Tamil Nadu",
      cityStateZip: "Erode, Tamil Nadu",
      country: "India",
    },
    headOffice: {
      label: "Head Office — Erode",
      address: "10/19, Iswaraya Hotel Opp, Brough Road, Erode, Tamil Nadu",
      mapsQuery: "10/19, Iswaraya Hotel Opp, Brough Road, Erode, Tamil Nadu",
      embedUrl:
        "https://www.google.com/maps?q=Brough+Road,+Erode,+Tamil+Nadu&output=embed",
      externalUrl:
        "https://www.google.com/maps/search/?api=1&query=Brough+Road+Erode+Tamil+Nadu",
    },
    branchOffice: {
      label: "Branch Office — Coimbatore",
      address:
        "88/366, Opp Ashirwad Apartment, 5th Street, KK Pudhur, Saibaba Colony, Coimbatore",
      mapsQuery:
        "KK Pudhur, Saibaba Colony, Coimbatore, Tamil Nadu",
      embedUrl:
        "https://www.google.com/maps?q=KK+Pudhur,+Saibaba+Colony,+Coimbatore,+Tamil+Nadu&output=embed",
      externalUrl:
        "https://www.google.com/maps/search/?api=1&query=KK+Pudhur+Saibaba+Colony+Coimbatore",
    },
    businessHours: "Mon – Sat: 9:00 AM – 6:00 PM",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Brough+Road,+Erode,+Tamil+Nadu&output=embed",
  },
  social: {
    linkedin: "https://www.linkedin.com",
    youtube: "https://www.youtube.com",
    instagram: "https://www.instagram.com",
    x: "https://x.com",
  },
  customAchievements: {
    yearsOfExperience: 11,
    projectsCompleted: 66,
    customersServed: null,
  },
};

export function getWhatsAppHref(customMessage?: string): string {
  const num = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent(
    customMessage || siteConfig.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${num}?text=${text}`;
}
