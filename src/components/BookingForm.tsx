import { useState } from "react";
import { SEEDED_STUDENTS } from "../data/seededStudents";
import { createBooking, payBooking } from "../api/bookings";
import { ApiError } from "../api/client";
import type { Booking, TrialClassWithAvailability } from "../types";
import StatusBanner from "./StatusBanner";

interface BookingFormProps {
  selectedClass: TrialClassWithAvailability | null;
  // called after a payment attempt resolves (success or failed), so the
  // parent page can refresh the class list's seat counts.
  onBookingSettled: () => void;
}

type Step = "choose_student" | "pending_payment" | "settled";

export default function BookingForm({
  selectedClass,
  onBookingSettled,
}: BookingFormProps) {
  const [studentId, setStudentId] = useState<number>(SEEDED_STUDENTS[0].id);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [reason, setReason] = useState<string | undefined>(undefined);
  const [step, setStep] = useState<Step>("choose_student");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function reset() {
    setBooking(null);
    setReason(undefined);
    setStep("choose_student");
    setError(null);
  }

  async function handleSubmitBooking() {
    if (!selectedClass) return;
    setLoading(true);
    setError(null);
    try {
      const created = await createBooking(studentId, selectedClass.id);
      setBooking(created);
      setStep("pending_payment");
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Failed to create booking.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function handlePay(forceFail: boolean) {
    if (!booking) return;
    setLoading(true);
    setError(null);
    try {
      // Resolves even when payment fails or the class filled up in the
      // meantime (status: "payment_failed") - it only throws for real
      // errors like an already-processed booking.
      const result = await payBooking(booking.id, forceFail);
      setBooking(result);
      setReason(result.reason);
      setStep("settled");
      onBookingSettled();
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Failed to process payment.",
      );
    } finally {
      setLoading(false);
    }
  }

  if (!selectedClass) {
    return (
      <p className="empty-state">Pick a trial class above to get started.</p>
    );
  }

  return (
    <div className="booking-form">
      <h3 className="booking-form__title">Booking: {selectedClass.subject}</h3>

      {step === "choose_student" && (
        <>
          <label className="field">
            <span className="field__label">Child</span>
            <select
              value={studentId}
              onChange={(e) => setStudentId(Number(e.target.value))}
              disabled={loading}
            >
              {SEEDED_STUDENTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} (parent: {s.parentName})
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            className="btn btn--primary"
            onClick={handleSubmitBooking}
            disabled={loading}
          >
            {loading ? "Booking..." : "Book Trial Class"}
          </button>
        </>
      )}

      {step === "pending_payment" && booking && (
        <>
          <StatusBanner booking={booking} />
          <p className="booking-form__hint">
            This is a mock payment step. Choose an outcome to simulate the
            payment gateway.
          </p>
          <div className="booking-form__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => handlePay(false)}
              disabled={loading}
            >
              {loading ? "Processing..." : "Pay Now"}
            </button>
            <button
              type="button"
              className="btn btn--danger"
              onClick={() => handlePay(true)}
              disabled={loading}
            >
              Simulate Failed Payment
            </button>
          </div>
        </>
      )}

      {step === "settled" && booking && (
        <>
          <StatusBanner booking={booking} reason={reason} />
          <button type="button" className="btn btn--secondary" onClick={reset}>
            Book Another Trial
          </button>
        </>
      )}

      {error && <p className="error-text">{error}</p>}
    </div>
  );
}
