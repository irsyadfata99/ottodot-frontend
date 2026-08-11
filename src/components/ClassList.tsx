import type { TrialClassWithAvailability } from "../types";

interface ClassListProps {
  classes: TrialClassWithAvailability[];
  selectedClassId: number | null;
  onSelect: (classId: number) => void;
}

function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function ClassList({
  classes,
  selectedClassId,
  onSelect,
}: ClassListProps) {
  if (classes.length === 0) {
    return <p className="empty-state">No trial classes available.</p>;
  }

  return (
    <div className="class-list">
      {classes.map((c) => {
        const isFull = c.available_seats <= 0;
        const isSelected = c.id === selectedClassId;

        return (
          <button
            key={c.id}
            type="button"
            className={
              "class-card" +
              (isSelected ? " class-card--selected" : "") +
              (isFull ? " class-card--full" : "")
            }
            disabled={isFull}
            onClick={() => onSelect(c.id)}
          >
            <div className="class-card__header">
              <span className="class-card__subject">{c.subject}</span>
              <span
                className={
                  "class-card__badge" +
                  (isFull ? " class-card__badge--full" : "")
                }
              >
                {isFull ? "Full" : `${c.available_seats} seat(s) left`}
              </span>
            </div>
            <div className="class-card__meta">
              {formatDateTime(c.starts_at)} · {c.confirmed_count}/{c.capacity}{" "}
              confirmed
            </div>
            <div className="class-card__seats" aria-hidden="true">
              {Array.from({ length: c.capacity }).map((_, i) => (
                <span
                  key={i}
                  className={
                    "seat-dot" +
                    (i < c.confirmed_count ? " seat-dot--filled" : "")
                  }
                />
              ))}
            </div>
          </button>
        );
      })}
    </div>
  );
}
