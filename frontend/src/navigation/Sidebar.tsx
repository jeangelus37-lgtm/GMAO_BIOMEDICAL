import { NavLink } from 'react-router-dom';
import NavItem from './NavItem';

export default function Sidebar() {
  return (
    <aside className="p-4 border-r border-white/10">
      <div className="text-xl font-semibold mb-4">GMAO</div>
      <nav className="space-y-2">
        <NavItem to="/" label="Dashboard" />
        <NavItem to="/services" label="Services" />
        <NavItem to="/equipment" label="Équipements" />
        <NavItem to="/maintenance" label="Maintenance" />
        <NavItem to="/reports" label="Rapports" />
        <NavItem to="/stock" label="Stock" />
        <NavItem to="/audit" label="Audit" />
        <NavItem to="/training" label="Formation" />
        <NavItem to="/settings" label="Paramètres" />
      </nav>
    </aside>
  );
}
