import type { Booking } from "../types";

interface StatusBannerProps {
  booking: Booking;
  reason?: string;
}

const STATUS_LABEL: Record<Booking["status"], string> = {
  pending_payment: "Pending Payment",
  confirmed: "Confirmed 🎉",
  payment_failed: "Payment Failed",
  cancelled: "Cancelled",
};

export default function StatusBanner({ booking, reason }: StatusBannerProps) {
  return (
    <div className={`status-banner status-banner--${booking.status}`}>
      <div className="status-banner__title">{STATUS_LABEL[booking.status]}</div>
      <div className="status-banner__detail">
        Booking #{booking.id} · Student #{booking.student_id} · Class #
        {booking.trial_class_id}
      </div>
      {reason && <div className="status-banner__reason">{reason}</div>}
    </div>
  );
}
