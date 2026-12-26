import { NextResponse } from "next/server";
import { API_CONFIG, API_ENDPOINTS } from "@/config/api";

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid multipart form-data payload.",
        data: null,
      },
      { status: 400 }
    );
  }

  const baseUrl = API_CONFIG.baseUrl.replace(/\/+$/, "");
  const targetUrl = `${baseUrl}${API_ENDPOINTS.quotes.add}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), API_CONFIG.timeoutMs);

  try {
    const upstream = await fetch(targetUrl, {
      method: "POST",
      body: formData,
      cache: "no-store",
      signal: controller.signal,
    });

    const rawText = await upstream.text();
    try {
      const data = rawText ? JSON.parse(rawText) : {};
      return NextResponse.json(data, { status: upstream.status });
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: `Upstream returned non-JSON response (HTTP ${upstream.status})`,
          data: null,
        },
        { status: upstream.ok ? 502 : upstream.status }
      );
    }
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? `Backend request failed (${targetUrl}): ${error.message}`
            : `Backend request failed (${targetUrl})`,
        data: null,
      },
      { status: 502 }
    );
  } finally {
    clearTimeout(timer);
  }
}
