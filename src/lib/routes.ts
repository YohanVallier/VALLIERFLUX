import { caseStudyIds } from '../content/case-studies';
import type { Locale } from '../types/content';

export type Route =
  | { kind: 'home'; locale: Locale }
  | { kind: 'project'; projectId: string; locale: Locale };

export const homeRoute: Route = { kind: 'home', locale: 'pt' };

/** Normaliza a base pública (`/` ou `/VALLIERFLUX`) sem barra final. */
export function normalizeBase(base: string): string {
  if (!base || base === '/') return '';
  const withLeading = base.startsWith('/') ? base : `/${base}`;
  return withLeading.replace(/\/+$/, '');
}

/** Converte o pathname do navegador (com base e idioma) em uma rota da aplicação. */
export function parseRoute(pathname: string, base: string): Route {
  const normalizedBase = normalizeBase(base);
  let path = pathname;

  if (normalizedBase && (path === normalizedBase || path.startsWith(`${normalizedBase}/`))) {
    path = path.slice(normalizedBase.length);
  }

  path = path.replace(/index\.html$/, '');
  const segments = path.split('/').filter(Boolean);

  let locale: Locale = 'pt';
  if (segments[0] === 'en') {
    locale = 'en';
    segments.shift();
  } else if (segments[0] === 'pt') {
    segments.shift();
  }

  if (segments.length === 2 && segments[0] === 'projetos') {
    const projectId = segments[1];
    if (projectId && caseStudyIds.has(projectId)) {
      return { kind: 'project', projectId, locale };
    }
  }

  return { kind: 'home', locale };
}

/** URL pública da home respeitando a base de publicação e o idioma. */
export function homeHref(base: string, locale: Locale = 'pt'): string {
  const normalizedBase = normalizeBase(base);
  const root = normalizedBase ? `${normalizedBase}/` : '/';
  return locale === 'en' ? `${root}en/` : root;
}

/** URL pública de um estudo de caso. Só use para ids existentes. */
export function caseStudyHref(base: string, projectId: string, locale: Locale = 'pt'): string {
  return `${homeHref(base, locale)}projetos/${projectId}/`;
}

/** URL pública de qualquer rota conhecida. */
export function routeHref(base: string, route: Route): string {
  return route.kind === 'project'
    ? caseStudyHref(base, route.projectId, route.locale)
    : homeHref(base, route.locale);
}
