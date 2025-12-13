import { useEffect } from 'react';
import { useAppStore } from '../state_management/useAppStore';

export function useTheme() {
  const theme = useAppStore(s => s.ui.theme);
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
}
