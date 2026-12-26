import { API_ENDPOINTS } from "@/config/api";
import { proxyBackendRequest, readOptionalJsonBody } from "@/lib/apiProxy";

export async function POST(request: Request) {
  const rawBody = await readOptionalJsonBody(request);
  const bodyObj =
    rawBody && typeof rawBody === "object"
      ? (rawBody as Record<string, unknown>)
      : {};

  const pageNum = Number(bodyObj.page);
  const limitNum = Number(bodyObj.limit);

  return proxyBackendRequest({
    endpoint: API_ENDPOINTS.completedProjects.projects,
    method: "POST",
    body: {
      page: Number.isFinite(pageNum) && pageNum > 0 ? pageNum : 1,
      limit: Number.isFinite(limitNum) && limitNum > 0 ? limitNum : 30,
    },
  });
}
