import { Outlet } from 'react-router-dom';
import Sidebar from './navigation/Sidebar';
import Topbar from './navigation/Topbar';
import AlertBanner from './components/alerts/AlertBanner';
import { useTheme } from './hooks/useTheme';
import { useTranslation } from 'react-i18next';

export default function App() {
  useTheme();
  const { t } = useTranslation('common');
  return (
    <div className="app-grid">
      <Sidebar />
      <div className="content">
        <Topbar title={t('appTitle', 'GMAO Biomédicale')} />
        <AlertBanner />
        <Outlet />
      </div>
    </div>
  );
}
