import { useAlertSound } from '../../hooks/useAlertSound';
import { useAppStore } from '../../state_management/useAppStore';

export default function SoundAlert() {
  const { play } = useAlertSound();
  const enabled = useAppStore(s => s.ui.alertsEnabled);
  const toggle = useAppStore(s => s.toggleAlerts);
  return (
    <div className="flex items-center gap-2">
      <button className="px-2 py-1 border rounded" onClick={play}>Test son</button>
      <label className="flex items-center gap-1">
        <input type="checkbox" checked={enabled} onChange={toggle} />
        Alertes sonores
      </label>
    </div>
  );
}
