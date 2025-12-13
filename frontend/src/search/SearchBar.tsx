import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function SearchBar({ onSearch }: { onSearch: (q:string)=>void }) {
  const { t } = useTranslation('common');
  const [q, setQ] = useState('');
  return (
    <div className="flex gap-2">
      <input
        placeholder={t('search')}
        value={q}
        onChange={e=>setQ(e.target.value)}
        className="px-2 py-1 border bg-transparent"
      />
      <button className="px-3 py-1 border rounded" onClick={()=>onSearch(q)}>OK</button>
    </div>
  );
}
