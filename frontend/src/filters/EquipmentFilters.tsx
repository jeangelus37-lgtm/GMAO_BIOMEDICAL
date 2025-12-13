import { useState } from 'react';

export default function EquipmentFilters({ onChange }: { onChange: (f: any)=>void }) {
  const [criticality, setCriticality] = useState<string>('');
  const [status, setStatus] = useState<string>('');
  return (
    <div className="flex gap-2">
      <select value={criticality} onChange={e=>{ setCriticality(e.target.value); onChange({ criticality: e.target.value }); }} className="border px-2 py-1 bg-transparent">
        <option value="">Criticité</option>
        {['A','B','C','D','E'].map(c=> <option key={c} value={c}>{c}</option>)}
      </select>
      <select value={status} onChange={e=>{ setStatus(e.target.value); onChange({ status: e.target.value }); }} className="border px-2 py-1 bg-transparent">
        <option value="">Statut</option>
        {['active','down','maintenance'].map(s=> <option key={s} value={s}>{s}</option>)}
      </select>
    </div>
  );
}
