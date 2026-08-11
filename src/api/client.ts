const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";

export class ApiError extends Error {
  code: string | undefined;
  status: number;

  constructor(message: string, code: string | undefined, status: number) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = status;
  }
}

/**
 * Thin fetch wrapper:
 * - prefixes BASE_URL (routes are NOT prefixed with /api - see app.ts:
 *   app.use("/classes", ...), app.use("/bookings", ...))
 * - JSON in / JSON out
 * - on non-2xx, parses the backend's error body shape:
 *     { error: "SOME_CODE", message: "..." }   (from app.ts error handler)
 *   and throws ApiError so components can branch on `err.code`
 *   (e.g. "CLASS_FULL", "DUPLICATE_CONFIRMED_BOOKING").
 *
 * NOTE: a failed/full payment on POST /bookings/:id/pay is NOT an HTTP
 * error - the backend returns 200 with the booking (status:
 * "payment_failed") plus an optional `reason` field. Callers should check
 * `booking.status`, not rely on a thrown ApiError, to detect that case.
 */
export async function apiRequest<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  const text = await res.text();
  const body = text ? JSON.parse(text) : undefined;

  if (!res.ok) {
    const errBody = body as { error?: string; message?: string } | undefined;
    throw new ApiError(
      errBody?.message ?? "Something went wrong. Please try again.",
      errBody?.error,
      res.status,
    );
  }

  return body as T;
}
