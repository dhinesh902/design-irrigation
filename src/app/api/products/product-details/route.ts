import { NextResponse } from "next/server";
import { API_ENDPOINTS } from "@/config/api";
import { proxyBackendRequest } from "@/lib/apiProxy";

export async function POST(request: Request) {
  let id = 0;

  try {
    const body = (await request.json()) as { id?: unknown };
    id = Number(body?.id);
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid JSON body. Expected { id: number }",
        data: null,
      },
      { status: 400 }
    );
  }

  if (!Number.isFinite(id) || id <= 0) {
    return NextResponse.json(
      {
        success: false,
        message: "A valid positive product id is required.",
        data: null,
      },
      { status: 400 }
    );
  }

  return proxyBackendRequest({
    endpoint: API_ENDPOINTS.products.details,
    method: "POST",
    body: { id },
  });
}
