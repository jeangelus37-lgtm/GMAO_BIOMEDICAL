import { motion } from 'framer-motion';

export default function DashboardCards() {
  const items = [
    { label: 'MTBF (h)', value: 0 },
    { label: 'MTTR (h)', value: 0 },
    { label: 'Taux de dispo (%)', value: 100 },
    { label: 'Interventions ouvertes', value: 0 }
  ];

  return (
    <div className="grid grid-cols-4 gap-4">
      {items.map((it, idx) => (
        <motion.div key={it.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx*0.05 }}
          className="card">
          <div className="opacity-70">{it.label}</div>
          <div className="text-2xl font-semibold">{it.value}</div>
        </motion.div>
      ))}
    </div>
  );
}
