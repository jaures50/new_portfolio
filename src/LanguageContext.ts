import { createContext, useContext } from 'react';
import { translations, type Language } from './i18n';

export interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  copy: (typeof translations)[Language];
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export const useLanguage = (): LanguageContextValue => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
};
