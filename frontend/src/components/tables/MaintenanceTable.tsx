import React from 'react';

type MaintenanceItem = Record<string, any>;

export default function MaintenanceTable({ data }: { data: MaintenanceItem[] }) {
  return (
    <div>
      {data.length === 0 ? (
        <div className="text-sm text-muted">No maintenance records (placeholder)</div>
      ) : (
        <table className="min-w-full">
          <thead>
            <tr>
              <th>ID</th>
              <th>Equipment</th>
              <th>Type</th>
              <th>Start</th>
              <th>End</th>
            </tr>
          </thead>
          <tbody>
            {data.map((r, i) => (
              <tr key={i}>
                <td>{r.id}</td>
                <td>{r.equipment_id}</td>
                <td>{r.type}</td>
                <td>{String(r.start_time)}</td>
                <td>{String(r.end_time)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
