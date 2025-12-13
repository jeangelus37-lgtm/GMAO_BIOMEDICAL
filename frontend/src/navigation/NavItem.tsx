import { NavLink } from 'react-router-dom';

export default function NavItem({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `block px-3 py-2 rounded-md ${isActive ? 'bg-white/10' : 'hover:bg-white/5'}`
      }
    >
      {label}
    </NavLink>
  );
}
