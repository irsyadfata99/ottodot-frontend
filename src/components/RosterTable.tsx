import type { RosterResponse } from "../types";

interface RosterTableProps {
  roster: RosterResponse | null;
  loading: boolean;
}

export default function RosterTable({ roster, loading }: RosterTableProps) {
  if (loading) {
    return <p className="empty-state">Loading roster...</p>;
  }

  if (!roster) {
    return (
      <p className="empty-state">Pick a trial class to view its roster.</p>
    );
  }

  if (roster.students.length === 0) {
    return (
      <p className="empty-state">
        No confirmed students yet for this class (0/{roster.confirmed_count}).
      </p>
    );
  }

  return (
    <div className="roster-table-wrap">
      <p className="roster-table__summary">
        {roster.confirmed_count} confirmed student
        {roster.confirmed_count === 1 ? "" : "s"}
      </p>
      <table className="roster-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Parent</th>
            <th>Parent Email</th>
            <th>Booking ID</th>
          </tr>
        </thead>
        <tbody>
          {roster.students.map((entry) => (
            <tr key={entry.booking_id}>
              <td data-label="Student">{entry.student_name}</td>
              <td data-label="Parent">{entry.parent_name}</td>
              <td data-label="Parent Email">{entry.parent_email}</td>
              <td data-label="Booking ID">#{entry.booking_id}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
