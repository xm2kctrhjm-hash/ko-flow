import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import type { Lang } from '../i18n/translations';
import { TRANSLATIONS } from '../i18n/translations';
import type { Region } from '../i18n/regions';
import { DEFAULT_REGION, formatPrice as _formatPrice } from '../i18n/regions';

interface LocaleContextType {
  lang: Lang;
  region: Region;
  setLang: (lang: Lang) => void;
  setRegion: (region: Region) => void;
  t: (key: string) => string;
  formatPrice: (eurPrice: number) => string;
}

const LocaleContext = createContext<LocaleContextType | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');
  const [region, setRegionState] = useState<Region>(DEFAULT_REGION);

  const setLang = useCallback((l: Lang) => setLangState(l), []);

  const setRegion = useCallback((r: Region) => {
    setRegionState(r);
    setLangState(r.lang);
  }, []);

  const t = useCallback(
    (key: string): string => {
      const dict = TRANSLATIONS[lang];
      const fallback = TRANSLATIONS['en'];
      return dict[key] ?? fallback[key] ?? key;
    },
    [lang]
  );

  const formatPrice = useCallback(
    (eurPrice: number): string => _formatPrice(eurPrice, region),
    [region]
  );

  const value = useMemo(
    () => ({ lang, region, setLang, setRegion, t, formatPrice }),
    [lang, region, setLang, setRegion, t, formatPrice]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextType {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider');
  return ctx;
}
