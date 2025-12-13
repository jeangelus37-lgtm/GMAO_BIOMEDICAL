import { useAppStore } from '../state_management/useAppStore';
import { useTranslation } from 'react-i18next';

export default function Topbar({ title }: { title: string }) {
  const { t } = useTranslation('common');
  const theme = useAppStore(s => s.ui.theme);
  const setTheme = useAppStore(s => s.setTheme);
  const locale = useAppStore(s => s.ui.locale);
  const setLocale = useAppStore(s => s.setLocale);

  return (
    <header className="flex items-center justify-between p-3 border-b border-white/10">
      <h1 className="text-lg">{title}</h1>
      <div className="flex gap-2 items-center">
        <label>{t('theme')}</label>
        <select value={theme} onChange={e => setTheme(e.target.value as any)} className="bg-transparent border px-2 py-1">
          <option value="dark">{t('dark')}</option>
          <option value="light">{t('light')}</option>
        </select>
        <label>{t('language')}</label>
        <select value={locale} onChange={e => setLocale(e.target.value as any)} className="bg-transparent border px-2 py-1">
          <option value="fr">FR</option>
          <option value="en">EN</option>
        </select>
      </div>
    </header>
  );
}
