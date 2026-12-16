import { useEffect, useState, type ReactNode } from 'react';
import { LanguageContext } from './LanguageContext';
import { translations, type Language } from './i18n';

const isLanguage = (value: string | null): value is Language =>
  value === 'fr' || value === 'en' || value === 'es';

const getInitialLanguage = (): Language => {
  const savedLanguage = window.localStorage.getItem('portfolio-language');
  return isLanguage(savedLanguage) ? savedLanguage : 'fr';
};

const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    window.localStorage.setItem('portfolio-language', language);
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, copy: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageProvider;
