import { API_ENDPOINTS } from "@/config/api";
import { proxyBackendRequest, readOptionalJsonBody } from "@/lib/apiProxy";

export async function POST(request: Request) {
  const rawBody = await readOptionalJsonBody(request);
  const bodyObj =
    rawBody && typeof rawBody === "object"
      ? (rawBody as Record<string, unknown>)
      : {};

  return proxyBackendRequest({
    endpoint: API_ENDPOINTS.categories.getAll,
    method: "POST",
    body: {
      status: typeof bodyObj.status === "string" && bodyObj.status.trim()
        ? bodyObj.status.trim()
        : "active",
    },
  });
}
