import { NextResponse } from "next/server";
import { API_CONFIG } from "@/config/api";

interface ProxyOptions {
  endpoint: string;
  method: "GET" | "POST";
  body?: unknown;
}

export async function readOptionalJsonBody(request: Request): Promise<unknown> {
  try {
    const text = await request.text();
    return text.trim() ? JSON.parse(text) : {};
  } catch {
    return {};
  }
}

/**
 * Proxies a request to the configured upstream backend base URL (http://localhost:5000 by default).
 */
export async function proxyBackendRequest({
  endpoint,
  method,
  body,
}: ProxyOptions): Promise<NextResponse> {
  const baseUrl = API_CONFIG.backendBaseUrl;
  const normalizedEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const targetUrl = `${baseUrl}${normalizedEndpoint}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), API_CONFIG.timeoutMs);

  try {
    const upstream = await fetch(targetUrl, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: method === "POST" ? JSON.stringify(body ?? {}) : undefined,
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
