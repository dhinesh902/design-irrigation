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
  legalName: "Design Irrigation Solutions",
  tagline: "Smart Irrigation. Sustainable Future.",
  description:
    "Delivering innovative irrigation solutions for agriculture, landscapes, and efficient water management.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://designirrigation.com",
  /**
   * Configurable company background details.
   * Populate via environment variables or edit directly once verified company records are supplied.
   */
  companyProfile: {
    foundedYear: process.env.NEXT_PUBLIC_FOUNDED_YEAR || null,
    headquartersRegion:
      process.env.NEXT_PUBLIC_HQ_REGION || "Global & Regional Distribution",
    certifications: [] as string[],
  },
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@designirrigation.com",
    salesEmail:
      process.env.NEXT_PUBLIC_SALES_EMAIL || "sales@designirrigation.com",
    supportEmail:
      process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@designirrigation.com",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+1 (000) 000-0000",
    phoneDisplayNote: "Configure official phone line in src/config/site.ts",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "10000000000",
    whatsappDefaultMessage:
      "Hello Design Irrigation team, I would like to discuss an irrigation project.",
    address: {
      line1:
        process.env.NEXT_PUBLIC_ADDRESS_LINE1 ||
        "Design Irrigation Corporate Office",
      line2:
        process.env.NEXT_PUBLIC_ADDRESS_LINE2 ||
        "Irrigation Engineering & Hydraulics Center",
      cityStateZip:
        process.env.NEXT_PUBLIC_ADDRESS_CITY ||
        "Configurable Business Address",
      country: process.env.NEXT_PUBLIC_ADDRESS_COUNTRY || "International",
    },
    businessHours: "Monday – Saturday, 8:30 AM – 6:00 PM",
    googleMapsEmbedUrl:
      process.env.NEXT_PUBLIC_MAPS_EMBED_URL ||
      "https://www.google.com/maps?q=Agricultural+Water+Management&output=embed",
  },
  social: {
    linkedin: "https://www.linkedin.com",
    youtube: "https://www.youtube.com",
    instagram: "https://www.instagram.com",
    x: "https://x.com",
  },
  /**
   * Company statistics counters.
   * Replace null values with verified figures in src/config/site.ts or NEXT_PUBLIC_STAT_* env vars.
   * When null, the Statistics section prioritizes verified platform/catalog metrics instead of inventing numbers.
   */
  customAchievements: {
    yearsOfExperience: process.env.NEXT_PUBLIC_STAT_YEARS
      ? Number(process.env.NEXT_PUBLIC_STAT_YEARS)
      : null,
    projectsCompleted: process.env.NEXT_PUBLIC_STAT_PROJECTS
      ? Number(process.env.NEXT_PUBLIC_STAT_PROJECTS)
      : null,
    customersServed: process.env.NEXT_PUBLIC_STAT_CUSTOMERS
      ? Number(process.env.NEXT_PUBLIC_STAT_CUSTOMERS)
      : null,
  },
};

export function getWhatsAppHref(customMessage?: string): string {
  const num = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent(
    customMessage || siteConfig.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${num}?text=${text}`;
}
