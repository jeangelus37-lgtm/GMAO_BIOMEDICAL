import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Initialize i18n with empty resources, then load translation files dynamically.
i18n.use(initReactI18next).init({
  lng: 'fr',
  fallbackLng: 'en',
  resources: {},
  interpolation: { escapeValue: false }
});

const locales: Record<string, string[]> = {
  fr: ['common', 'dashboard', 'equipment', 'maintenance', 'audit'],
  en: ['common', 'dashboard', 'equipment', 'maintenance', 'audit']
};

async function loadLocales() {
  for (const [lang, files] of Object.entries(locales)) {
    for (const file of files) {
      try {
        const mod = await import(`./${lang}/${file}.json`);
        const data = (mod && (mod.default ?? mod)) || {};
        i18n.addResourceBundle(lang, file, data, true, true);
      } catch (err) {
        // If a file is missing, continue without breaking the app.
        // console.warn(`i18n: missing ${lang}/${file}.json`);
      }
    }
  }
}

// Kick off async loading (non-blocking). Components can still use i18n and
// will pick up resources once loaded.
loadLocales();

export default i18n;
