import React from 'react';

type Props = { onSubmit?: (payload: any) => void };

export default function MaintenanceForm({ onSubmit }: Props) {
  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { mock: true };
    onSubmit?.(payload);
  };

  return (
    <form onSubmit={handle} className="card p-4">
      <h3 className="text-lg mb-2">Créer intervention (placeholder)</h3>
      <div className="space-x-2">
        <button className="btn btn-primary" type="submit">Submit</button>
      </div>
    </form>
  );
}
