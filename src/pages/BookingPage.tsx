import { useCallback, useEffect, useState } from "react";
import { getClasses } from "../api/classes";
import { ApiError } from "../api/client";
import type { TrialClassWithAvailability } from "../types";
import ClassList from "../components/ClassList";
import BookingForm from "../components/BookingForm";

export default function BookingPage() {
  const [classes, setClasses] = useState<TrialClassWithAvailability[]>([]);
  const [selectedClassId, setSelectedClassId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadClasses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getClasses();
      setClasses(data);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Failed to load classes.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadClasses();
  }, [loadClasses]);

  const selectedClass = classes.find((c) => c.id === selectedClassId) ?? null;

  return (
    <div className="page">
      <h2 className="page__title">Book a Trial Class</h2>

      {loading && <p className="empty-state">Loading trial classes...</p>}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && (
        <ClassList
          classes={classes}
          selectedClassId={selectedClassId}
          onSelect={setSelectedClassId}
        />
      )}

      <div className="page__section">
        <BookingForm
          selectedClass={selectedClass}
          // Re-fetch classes after a booking settles so seat counts
          // (available_seats / confirmed_count) reflect the outcome
          // immediately, without needing a manual page refresh.
          onBookingSettled={loadClasses}
        />
      </div>
    </div>
  );
}
