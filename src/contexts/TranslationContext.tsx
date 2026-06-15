'use client';

import { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import en from '../../locales/en.json';
import zh from '../../locales/zh.json';
import km from '../../locales/km.json';

export type Locale = 'en' | 'zh' | 'km';

const translations: Record<Locale, Record<string, unknown>> = { en, zh, km };

interface TranslationContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

export const TranslationContext = createContext<TranslationContextType>({
  locale: 'en',
  setLocale: () => {},
  t: (key: string) => key,
});

function getNestedValue(obj: Record<string, unknown>, path: string): string {
  const keys = path.split('.');
  let current: unknown = obj;
  for (const key of keys) {
    if (current && typeof current === 'object') {
      current = (current as Record<string, unknown>)[key];
    } else {
      return path;
    }
  }
  return typeof current === 'string' ? current : path;
}

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('zkth-locale') as Locale | null;
      if (saved && translations[saved]) return saved;
    }
    return 'en';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-locale', locale);
  }, [locale]);

  const changeLocale = useCallback((newLocale: Locale) => {
    setLocale(newLocale);
    localStorage.setItem('zkth-locale', newLocale);
  }, []);

  const t = useCallback(
    (key: string): string => {
      return getNestedValue(translations[locale], key);
    },
    [locale]
  );

  return (
    <TranslationContext.Provider value={{ locale, setLocale: changeLocale, t }}>
      {children}
    </TranslationContext.Provider>
  );
}
