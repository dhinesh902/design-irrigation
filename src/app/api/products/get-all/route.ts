import { NextResponse } from "next/server";
import { API_ENDPOINTS } from "@/config/api";
import { proxyBackendRequest, readOptionalJsonBody } from "@/lib/apiProxy";

export async function POST(request: Request) {
  const rawBody = await readOptionalJsonBody(request);
  const bodyObj =
    rawBody && typeof rawBody === "object"
      ? (rawBody as Record<string, unknown>)
      : {};

  const status =
    typeof bodyObj.status === "string" && bodyObj.status.trim()
      ? bodyObj.status.trim()
      : "active";

  const payload: { status: string; categoryid?: number; search?: string } = {
    status,
  };

  if (
    bodyObj.categoryid !== undefined &&
    bodyObj.categoryid !== null &&
    String(bodyObj.categoryid).trim() !== ""
  ) {
    const categoryid = Number(bodyObj.categoryid);
    if (!Number.isFinite(categoryid) || categoryid <= 0) {
      return NextResponse.json(
        {
          success: false,
          message: "A valid positive categoryid is required.",
          data: [],
        },
        { status: 400 }
      );
    }
    payload.categoryid = categoryid;
  }

  if (typeof bodyObj.search === "string" && bodyObj.search.trim()) {
    payload.search = bodyObj.search.trim();
  }

  return proxyBackendRequest({
    endpoint: API_ENDPOINTS.products.getAll,
    method: "POST",
    body: payload,
  });
}
