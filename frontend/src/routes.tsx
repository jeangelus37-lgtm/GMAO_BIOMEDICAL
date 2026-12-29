
import { createBrowserRouter } from 'react-router-dom';

import App from './App';
import HomePage from './pages/home/HomePage';
import ServicesPage from './pages/services/ServicesPage';
import EquipmentPage from './pages/equipment/EquipmentPage';
import MaintenancePage from './pages/maintenance/MaintenancePage';
import ReportsPage from './pages/reports/ReportsPage';
import StockPage from './pages/stock/StockPage';
import AuditPage from './pages/audit/AuditPage';
import TrainingPage from './pages/training/TrainingPage';
import SettingsPage from './pages/settings/SettingsPage';

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <App />,
      children: [
        { index: true, element: <HomePage /> },
        { path: 'services', element: <ServicesPage /> },
        { path: 'equipment', element: <EquipmentPage /> },
        { path: 'maintenance', element: <MaintenancePage /> },
        { path: 'reports', element: <ReportsPage /> },
        { path: 'stock', element: <StockPage /> },
        { path: 'audit', element: <AuditPage /> },
        { path: 'training', element: <TrainingPage /> },
        { path: 'settings', element: <SettingsPage /> }
      ]
    }
  ],
  {
    basename: import.meta.env.BASE_URL
  }
);
