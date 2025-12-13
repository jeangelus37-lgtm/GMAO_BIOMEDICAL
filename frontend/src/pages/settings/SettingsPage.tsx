import { useAppStore } from '../../state_management/useAppStore';

export default function SettingsPage() {
  const { ui, setTheme, setLocale, toggleAlerts } = useAppStore();
  return (
    <section className="p-4 space-y-4">
      <div className="card space-y-3">
        <div className="flex items-center gap-2">
          <label>Thème</label>
          <select value={ui.theme} onChange={e=>setTheme(e.target.value as any)} className="border bg-transparent px-2 py-1">
            <option value="dark">Sombre</option>
            <option value="light">Clair</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label>Langue</label>
          <select value={ui.locale} onChange={e=>setLocale(e.target.value as any)} className="border bg-transparent px-2 py-1">
            <option value="fr">FR</option>
            <option value="en">EN</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label>Alertes sonores</label>
          <input type="checkbox" checked={ui.alertsEnabled} onChange={toggleAlerts} />
        </div>
      </div>
    </section>
  );
}
