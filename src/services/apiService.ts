import { API_CONFIG, API_ENDPOINTS } from "@/config/api";
import { divisions, type DivisionSlug } from "@/data/divisions";
import { productCategories, products } from "@/data/products";

export interface PaginationMeta {
  totalitems: number;
  totalpages: number;
  currentpage: number;
  perpage: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: PaginationMeta;
}

export interface ApplicationItem {
  id: number;
  applicationname: string;
  description: string;
  status: string;
  createdat: string;
  updatedat: string;
}

export interface ApplicationProductItem {
  id: number;
  applicationid: number;
  productid: number;
  productname: string;
}

export interface CategoryNameItem {
  id: number;
  categoryname: string;
}

export interface CategoryItem {
  id: number;
  categoryname: string;
  categoryimage: string;
  description: string;
  status: string;
  createdat?: string;
  updatedat?: string;
}

export interface GetCategoriesRequest {
  status?: string;
}

export interface GetProductsRequest {
  status?: string;
  categoryid?: number;
  search?: string;
}

export interface ContactUsAddRequest {
  fullname: string;
  mobile: string;
  email: string;
  interested: string;
  description: string;
}

export interface CompletedProjectListItem {
  id: number;
  thumbnailimage: string;
  projectname: string;
  location: string;
}

export interface CompletedProjectGallerySite {
  siteimage: string;
  sitename: string;
}

export interface CompletedProjectInstalledProduct {
  id: number;
  thumnailimage: string;
  productname: string;
  shortdescription: string;
}

export interface CompletedProjectDetails {
  id: number;
  thumbnailimage: string;
  projectname: string;
  location: string;
  shortdescription: string;
  description: string;
  projectscope: string;
  features: string | string[];
  galleries: string | CompletedProjectGallerySite[];
  installedproductsids?: string | number[];
  createdat?: string;
  updatedat?: string;
  installedproducts?: CompletedProjectInstalledProduct[];
}

export interface WebsiteGalleryItem {
  id: number;
  image: string;
  title: string;
  shortdescription: string;
  createdat?: string;
  updatedat?: string;
}

export interface WebsiteBlogListItem {
  id: number;
  title: string;
  thumnailimage: string;
  shortdescription: string;
  publishedat?: string;
}

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogDetailsItem {
  id: number;
  title: string;
  thumnailimage: string;
  images: string | string[];
  shortdescription: string;
  description: string;
  content: string;
  tags: string | string[];
  authorname: string;
  faqs: string | BlogFaqItem[];
  status?: string;
  publishedat?: string;
  createdat?: string;
  updatedat?: string;
}

export interface CategoryProductNameItem {
  productid: number;
  productname: string;
}

export interface ProductNamesRequest {
  categoryid: number;
}

export interface ProductDetailsRequest {
  id: number;
}

export interface ProductDetailsCategory {
  id: number;
  categoryname: string;
  status: string;
}

export interface ProductDetailsItem {
  id: number;
  categoryid: number;
  productname: string;
  thumnailimage: string;
  productimages: string | string[];
  radius: string;
  precipitationrate: string;
  shortdescription: string;
  description: string;
  specifications: string | Record<string, unknown>;
  features: string | string[];
  keybenefits: string;
  warranty: string;
  status: string;
  userid?: number;
  createdat?: string;
  updatedat?: string;
  category?: ProductDetailsCategory;
}

export interface RelatedProductItem {
  id: number;
  categoryid: number;
  productname: string;
  thumnailimage: string;
  shortdescription: string;
  radius: string;
  precipitationrate: string;
  warranty: string;
  status: string;
}

export interface ProductDetailsResponseData {
  product: ProductDetailsItem;
  relatedproducts: RelatedProductItem[];
}

export class ApiError extends Error {
  readonly status: number;
  readonly endpoint: string;

  constructor(message: string, status: number, endpoint: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.endpoint = endpoint;
  }
}

/**
 * Global HTTP service class for communicating with backend API routes.
 */
export class ApiService {
  private readonly baseUrl: string;

  constructor(baseUrl: string = API_CONFIG.baseUrl) {
    this.baseUrl = baseUrl.replace(/\/+$/, "");
  }

  private buildUrl(endpoint: string): string {
    const normalizedEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
    return `${this.baseUrl}${normalizedEndpoint}`;
  }

  async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const url = this.buildUrl(endpoint);
    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    let payload: ApiResponse<T> | null = null;
    try {
      payload = (await response.json()) as ApiResponse<T>;
    } catch {
      payload = null;
    }

    if (!response.ok) {
      throw new ApiError(
        payload?.message || `Request failed with status ${response.status}`,
        response.status,
        endpoint
      );
    }

    if (!payload || !payload.success) {
      throw new ApiError(
        payload?.message || "API returned unsuccessful response",
        response.status,
        endpoint
      );
    }

    return payload;
  }

  async get<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      ...options,
      method: "GET",
    });
  }

  async post<T, TBody = Record<string, unknown>>(
    endpoint: string,
    body: TBody,
    options?: RequestInit
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      ...options,
      method: "POST",
      body: JSON.stringify(body),
    });
  }

  async getAllApplications(): Promise<ApplicationItem[]> {
    const res = await this.post<ApplicationItem[]>(
      API_ENDPOINTS.applications.getAll,
      {},
      { cache: "no-store" }
    );
    return Array.isArray(res.data) ? res.data : [];
  }

  async getApplicationProducts(): Promise<ApplicationProductItem[]> {
    const res = await this.post<ApplicationProductItem[]>(
      API_ENDPOINTS.applicationProducts.getAll,
      {},
      { cache: "no-store" }
    );
    return Array.isArray(res.data) ? res.data : [];
  }

  async getCategoryNames(): Promise<CategoryNameItem[]> {
    const res = await this.post<CategoryNameItem[]>(
      API_ENDPOINTS.categories.names,
      {},
      { cache: "no-store" }
    );
    return Array.isArray(res.data) ? res.data : [];
  }

  async getAllCategories(status: string = "active"): Promise<CategoryItem[]> {
    const res = await this.post<CategoryItem[], GetCategoriesRequest>(
      API_ENDPOINTS.categories.getAll,
      { status },
      { cache: "no-store" }
    );
    return Array.isArray(res.data) ? res.data : [];
  }

  async getAllProducts(
    params: GetProductsRequest = { status: "active" }
  ): Promise<ProductDetailsItem[]> {
    const trimmedSearch = params.search?.trim();
    const payload: GetProductsRequest = {
      status: params.status ?? "active",
      ...(params.categoryid !== undefined ? { categoryid: params.categoryid } : {}),
      ...(trimmedSearch ? { search: trimmedSearch } : {}),
    };
    const res = await this.post<ProductDetailsItem[], GetProductsRequest>(
      API_ENDPOINTS.products.getAll,
      payload,
      { cache: "no-store" }
    );
    return Array.isArray(res.data) ? res.data : [];
  }

  async getProductNamesByCategory(
    categoryid: number
  ): Promise<CategoryProductNameItem[]> {
    const res = await this.post<CategoryProductNameItem[], ProductNamesRequest>(
      API_ENDPOINTS.products.names,
      { categoryid },
      { cache: "no-store" }
    );
    return Array.isArray(res.data) ? res.data : [];
  }

  async getProductDetails(id: number): Promise<ProductDetailsResponseData> {
    const res = await this.post<ProductDetailsResponseData, ProductDetailsRequest>(
      API_ENDPOINTS.products.details,
      { id },
      { cache: "no-store" }
    );
    return res.data;
  }

  async submitContactUs(
    payload: ContactUsAddRequest
  ): Promise<ApiResponse<unknown>> {
    return this.post<unknown, ContactUsAddRequest>(
      API_ENDPOINTS.contactUs.add,
      payload,
      { cache: "no-store" }
    );
  }

  async submitQuote(formData: FormData): Promise<ApiResponse<unknown>> {
    const url = this.buildUrl(API_ENDPOINTS.quotes.add);
    const response = await fetch(url, {
      method: "POST",
      body: formData,
    });

    let payload: ApiResponse<unknown> | null = null;
    try {
      payload = (await response.json()) as ApiResponse<unknown>;
    } catch {
      payload = null;
    }

    if (!response.ok || !payload || !payload.success) {
      throw new ApiError(
        payload?.message || `Request failed with status ${response.status}`,
        response.status,
        API_ENDPOINTS.quotes.add
      );
    }

    return payload;
  }

  async getCompletedProjects(
    page: number = 1,
    limit: number = 30
  ): Promise<{
    items: CompletedProjectListItem[];
    meta: PaginationMeta | null;
  }> {
    const res = await this.post<
      CompletedProjectListItem[],
      { page: number; limit: number }
    >(
      API_ENDPOINTS.completedProjects.projects,
      { page, limit },
      { cache: "no-store" }
    );
    return {
      items: Array.isArray(res.data) ? res.data : [],
      meta: res.meta ?? null,
    };
  }

  async getCompletedProjectDetails(
    id: number
  ): Promise<CompletedProjectDetails> {
    const res = await this.post<CompletedProjectDetails, { id: number }>(
      API_ENDPOINTS.completedProjects.details,
      { id },
      { cache: "no-store" }
    );
    return res.data;
  }

  async getWebsiteGallery(
    page: number = 1,
    limit: number = 20
  ): Promise<{
    items: WebsiteGalleryItem[];
    meta: PaginationMeta | null;
  }> {
    const res = await this.post<
      WebsiteGalleryItem[],
      { page: number; limit: number }
    >(
      API_ENDPOINTS.galleries.website,
      { page, limit },
      { cache: "no-store" }
    );
    return {
      items: Array.isArray(res.data) ? res.data : [],
      meta: res.meta ?? null,
    };
  }

  async getWebsiteBlogs(
    page: number = 1,
    limit: number = 20
  ): Promise<{
    items: WebsiteBlogListItem[];
    meta: PaginationMeta | null;
  }> {
    const res = await this.post<
      WebsiteBlogListItem[],
      { page: number; limit: number }
    >(
      API_ENDPOINTS.blogs.website,
      { page, limit },
      { cache: "no-store" }
    );
    return {
      items: Array.isArray(res.data) ? res.data : [],
      meta: res.meta ?? null,
    };
  }

  async getBlogDetails(id: number): Promise<BlogDetailsItem> {
    const res = await this.post<BlogDetailsItem, { id: number }>(
      API_ENDPOINTS.blogs.details,
      { id },
      { cache: "no-store" }
    );
    return res.data;
  }
}

export const apiService = new ApiService();

function normalizeText(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function matchDivisionSlug(applicationName: string): DivisionSlug | null {
  const normalized = normalizeText(applicationName);
  const match = divisions.find(
    (d) =>
      normalizeText(d.title) === normalized ||
      normalizeText(d.slug) === normalized
  );
  return match ? (match.slug as DivisionSlug) : null;
}

export function resolveApplicationHref(applicationName: string): string {
  const slug = matchDivisionSlug(applicationName);
  if (slug) return `/divisions/${slug}`;
  return `/products?q=${encodeURIComponent(applicationName.trim())}`;
}

export function resolveCategoryHref(categoryName: string): string {
  const normalized = normalizeText(categoryName);
  const matched = productCategories.find(
    (cat) =>
      normalizeText(cat.name) === normalized ||
      normalizeText(cat.slug) === normalized ||
      normalizeText(cat.name).includes(normalized)
  );
  if (matched) return `/products?category=${matched.slug}`;
  return `/products?q=${encodeURIComponent(categoryName.trim())}`;
}

export function resolveProductHref(
  productName: string,
  productId?: number | string | null
): string {
  if (
    productId !== undefined &&
    productId !== null &&
    String(productId).trim() !== ""
  ) {
    const numericId = Number(productId);
    if (Number.isFinite(numericId) && numericId > 0) {
      return `/products/${numericId}`;
    }
  }
  const normalized = productName.trim().toLowerCase();
  const matched = products.find((p) => p.name.toLowerCase() === normalized);
  if (matched) return `/products/${matched.slug}`;
  return `/products?q=${encodeURIComponent(productName.trim())}`;
}

export function resolveMediaUrl(path?: string | null): string {
  const raw = (path || "").trim().replace(/\\/g, "/");
  if (!raw) return "/images/products/sprinklers.jpg";
  if (raw.startsWith("http://") || raw.startsWith("https://")) {
    return raw;
  }
  if (
    raw.startsWith("/images/") ||
    raw === "/di-logo.png" ||
    raw === "/hero.jpeg"
  ) {
    return raw;
  }
  const baseUrl = API_CONFIG.baseUrl.replace(/\/+$/, "");
  if (raw.startsWith("/")) {
    return `${baseUrl}${raw}`;
  }
  return `${baseUrl}/${raw}`;
}
