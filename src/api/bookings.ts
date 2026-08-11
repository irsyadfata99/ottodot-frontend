import { apiRequest } from "./client";
import type { Booking } from "../types";

// Backend may attach a `reason` when a pay attempt resolves to
// payment_failed (e.g. CLASS_FULL) - it's returned as HTTP 200, not thrown.
export interface PayBookingResult extends Booking {
  reason?: string;
}

export function createBooking(
  studentId: number,
  trialClassId: number,
): Promise<Booking> {
  return apiRequest<Booking>("/bookings", {
    method: "POST",
    body: JSON.stringify({
      studentId,
      trialClassId,
    }),
  });
}

/**
 * Confirms/pays for a pending booking.
 * `forceFail` lets the UI offer a "simulate failed payment" demo button,
 * mirroring the backend's mock payment override.
 *
 * IMPORTANT: this resolves (does not throw) even when the payment fails
 * or the class turned out to be full in the meantime - check
 * `result.status` (e.g. "payment_failed") rather than expecting a thrown
 * error for that case. It only throws ApiError for actual failures like
 * booking not found, already processed, or a genuine duplicate-confirmed
 * conflict.
 */
export function payBooking(
  bookingId: number,
  forceFail = false,
): Promise<PayBookingResult> {
  return apiRequest<PayBookingResult>(`/bookings/${bookingId}/pay`, {
    method: "POST",
    body: JSON.stringify({ forceFail }),
  });
}

export function getBookingStatus(bookingId: number): Promise<Booking> {
  return apiRequest<Booking>(`/bookings/${bookingId}`);
}
