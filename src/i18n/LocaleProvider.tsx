import { useEffect, type ReactNode } from 'react';
import { siteCopy } from '../content/site';
import type { Locale } from '../types/content';
import { LocaleContext } from './locale';

export interface LocaleProviderProps {
  locale: Locale;
  children: ReactNode;
}

export function LocaleProvider({ locale, children }: LocaleProviderProps) {
  useEffect(() => {
    document.documentElement.lang = siteCopy[locale].seo.language;
  }, [locale]);

  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}
