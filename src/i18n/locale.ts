import { createContext, useContext } from 'react';
import type { Locale } from '../types/content';

export const defaultLocale: Locale = 'pt';

export const LocaleContext = createContext<Locale>(defaultLocale);

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

export function alternateLocale(locale: Locale): Locale {
  return locale === 'pt' ? 'en' : 'pt';
}

/** Prefixo de idioma usado nas URLs (`/en`), vazio para o idioma padrão. */
export function localeSegment(locale: Locale): string {
  return locale === 'en' ? 'en' : '';
}
