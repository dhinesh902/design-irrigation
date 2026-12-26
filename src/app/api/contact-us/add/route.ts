import { NextResponse } from "next/server";
import { API_ENDPOINTS } from "@/config/api";
import { proxyBackendRequest } from "@/lib/apiProxy";

export async function POST(request: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid JSON request body.",
        data: null,
      },
      { status: 400 }
    );
  }

  return proxyBackendRequest({
    endpoint: API_ENDPOINTS.contactUs.add,
    method: "POST",
    body: {
      fullname: String(body.fullname || "").trim(),
      mobile: String(body.mobile || "").trim(),
      email: String(body.email || "").trim(),
      interested: String(body.interested || "").trim(),
      description: String(body.description || "").trim(),
    },
  });
}
