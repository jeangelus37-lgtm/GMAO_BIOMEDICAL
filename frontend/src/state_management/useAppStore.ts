import { create } from 'zustand';

type UIState = {
  theme: 'dark' | 'light';
  locale: 'fr' | 'en';
  alertsEnabled: boolean;
}

type AppState = {
  ui: UIState;
  setTheme: (t: UIState['theme']) => void;
  setLocale: (l: UIState['locale']) => void;
  toggleAlerts: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  ui: { theme: 'dark', locale: 'fr', alertsEnabled: true },
  setTheme: (t) => set(state => ({ ui: { ...state.ui, theme: t } })),
  setLocale: (l) => set(state => ({ ui: { ...state.ui, locale: l } })),
  toggleAlerts: () => set(state => ({ ui: { ...state.ui, alertsEnabled: !state.ui.alertsEnabled } }))
}));
