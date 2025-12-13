import { motion } from 'framer-motion';
import SoundAlert from './SoundAlert';

export default function AlertBanner() {
  // Empty state: show non-blocking info
  const showInfo = true;
  return showInfo ? (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-3 my-2 p-2 border border-white/10 rounded bg-white/5 flex items-center justify-between"
      role="status"
      aria-live="polite"
    >
      <span>Environnement de démonstration — aucune donnée chargée. Vous pouvez créer des équipements et des interventions.</span>
      <SoundAlert />
    </motion.div>
  ) : null;
}
