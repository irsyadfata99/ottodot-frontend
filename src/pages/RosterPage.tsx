import { useCallback, useEffect, useState } from "react";
import { getClasses } from "../api/classes";
import { getClassRoster } from "../api/roster";
import { ApiError } from "../api/client";
import type { RosterResponse, TrialClassWithAvailability } from "../types";
import RosterTable from "../components/RosterTable";

export default function RosterPage() {
  const [classes, setClasses] = useState<TrialClassWithAvailability[]>([]);
  const [selectedClassId, setSelectedClassId] = useState<number | null>(null);
  const [roster, setRoster] = useState<RosterResponse | null>(null);
  const [loadingClasses, setLoadingClasses] = useState(true);
  const [loadingRoster, setLoadingRoster] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getClasses()
      .then((data) => {
        setClasses(data);
        if (data.length > 0) setSelectedClassId(data[0].id);
      })
      .catch((err) => {
        setError(
          err instanceof ApiError ? err.message : "Failed to load classes.",
        );
      })
      .finally(() => setLoadingClasses(false));
  }, []);

  const loadRoster = useCallback(async (classId: number) => {
    setLoadingRoster(true);
    setError(null);
    try {
      const data = await getClassRoster(classId);
      setRoster(data);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Failed to load roster.",
      );
    } finally {
      setLoadingRoster(false);
    }
  }, []);

  useEffect(() => {
    if (selectedClassId !== null) {
      loadRoster(selectedClassId);
    }
  }, [selectedClassId, loadRoster]);

  return (
    <div className="page">
      <h2 className="page__title">Class Roster</h2>

      {loadingClasses && <p className="empty-state">Loading classes...</p>}

      {!loadingClasses && classes.length > 0 && (
        <label className="field">
          <span className="field__label">Trial Class</span>
          <select
            value={selectedClassId ?? ""}
            onChange={(e) => setSelectedClassId(Number(e.target.value))}
          >
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.subject} ({c.confirmed_count}/{c.capacity})
              </option>
            ))}
          </select>
        </label>
      )}

      {error && <p className="error-text">{error}</p>}

      <div className="page__section">
        <RosterTable roster={roster} loading={loadingRoster} />
      </div>
    </div>
  );
}
