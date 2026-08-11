// Mirrors backend/src/types/index.ts so the frontend and backend
// never drift on shape. If the backend types change, update this file too.

export type BookingStatus =
  | "pending_payment"
  | "confirmed"
  | "payment_failed"
  | "cancelled";

export type PaymentStatus = "success" | "failed";

export interface Parent {
  id: number;
  name: string;
  email: string;
}

export interface Student {
  id: number;
  parent_id: number;
  name: string;
}

export interface TrialClass {
  id: number;
  subject: string;
  starts_at: string;
  capacity: number;
}

export interface Booking {
  id: number;
  student_id: number;
  trial_class_id: number;
  status: BookingStatus;
  created_at: string;
}

export interface PaymentAttempt {
  id: number;
  booking_id: number;
  status: PaymentStatus;
  created_at: string;
}

export interface TrialClassWithAvailability extends TrialClass {
  confirmed_count: number;
  available_seats: number;
}

export interface RosterEntry {
  booking_id: number;
  student_id: number;
  student_name: string;
  parent_name: string;
  parent_email: string;
}

// Shape returned by GET /classes/:id/roster (see roster.controller.ts) -
// a wrapper object, not a bare array.
export interface RosterResponse {
  trial_class_id: number;
  confirmed_count: number;
  students: RosterEntry[];
}

// Shape of an error response from the backend (see BookingError in
// booking.service.ts): { message, code, status }
export interface ApiErrorBody {
  message: string;
  code?: string;
}
