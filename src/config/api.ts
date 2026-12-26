export const API_CONFIG = {
  baseUrl: "https://design-irrigation.up.railway.app",
  timeoutMs: 10000,
} as const;

export const API_ENDPOINTS = {
  applications: {
    getAll: "/api/applications/get-all",
  },
  applicationProducts: {
    getAll: "/api/application-products/get-application-products",
  },
  categories: {
    names: "/api/categories/names",
    getAll: "/api/categories/get-all",
  },
  products: {
    names: "/api/products/names",
    getAll: "/api/products/get-all",
    details: "/api/products/product-details",
  },
  contactUs: {
    add: "/api/contact-us/add",
  },
  quotes: {
    add: "/api/quotes/add",
  },
  completedProjects: {
    projects: "/api/completed-projects/projects",
    details: "/api/completed-projects/details",
  },
  galleries: {
    website: "/api/galleries/website",
  },
  blogs: {
    website: "/api/blogs/website",
    details: "/api/blogs/details",
  },
} as const;
