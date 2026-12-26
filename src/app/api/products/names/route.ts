import { NextResponse } from "next/server";
import { API_ENDPOINTS } from "@/config/api";
import { proxyBackendRequest } from "@/lib/apiProxy";

export async function POST(request: Request) {
  let categoryid = 0;

  try {
    const body = (await request.json()) as { categoryid?: unknown };
    categoryid = Number(body?.categoryid);
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid JSON body. Expected { categoryid: number }",
        data: [],
      },
      { status: 400 }
    );
  }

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

  return proxyBackendRequest({
    endpoint: API_ENDPOINTS.products.names,
    method: "POST",
    body: { categoryid },
  });
}
