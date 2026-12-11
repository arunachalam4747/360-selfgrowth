import { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  dictionaries,
} from '../i18n';

const STORAGE_KEY = 'sg360_lang';

const LanguageContext = createContext(null);

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED_LANGUAGES.includes(saved)) {
      return saved;
    }
  } catch {
    // Fallback cleanly if storage is unavailable
  }
  return DEFAULT_LANGUAGE;
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.setAttribute('lang', language);
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  const setLanguage = (nextLang) => {
    if (SUPPORTED_LANGUAGES.includes(nextLang)) {
      setLanguageState(nextLang);
    }
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === 'te' ? 'en' : 'te'));
  };

  const t = dictionaries[language] || dictionaries[DEFAULT_LANGUAGE];

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, toggleLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
