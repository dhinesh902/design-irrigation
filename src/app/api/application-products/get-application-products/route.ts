import { API_ENDPOINTS } from "@/config/api";
import { proxyBackendRequest, readOptionalJsonBody } from "@/lib/apiProxy";

export async function POST(request: Request) {
  const body = await readOptionalJsonBody(request);
  return proxyBackendRequest({
    endpoint: API_ENDPOINTS.applicationProducts.getAll,
    method: "POST",
    body,
  });
}
