import type { ApiResponse } from "./types";

const BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080/web";

export class ApiError extends Error {
  constructor(public code: string, message: string, public status: number) {
    super(message);
  }
}

/**
 * Shared fetch wrapper. Unwraps the backend ApiResponse envelope and throws
 * ApiError on failure. Pass a token for admin (/admin/**) calls.
 */
export async function apiFetch<T>(
  path: string,
  options: RequestInit & { token?: string } = {}
): Promise<T> {
  const { token, headers, ...rest } = options;
  const res = await fetch(`${BASE}${path}`, {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    cache: rest.cache ?? "no-store",
  });

  let body: ApiResponse<T>;
  try {
    body = (await res.json()) as ApiResponse<T>;
  } catch {
    throw new ApiError("PARSE_ERROR", "Invalid server response", res.status);
  }

  if (!res.ok || !body.success) {
    throw new ApiError(body?.code ?? "ERROR", body?.message ?? "Request failed", res.status);
  }
  return body.data;
}
