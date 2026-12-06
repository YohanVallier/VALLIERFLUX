import { caseStudyIds } from '../content/case-studies';

export type Route = { kind: 'home' } | { kind: 'project'; projectId: string };

export const homeRoute: Route = { kind: 'home' };

/** Normaliza a base pública (`/` ou `/VALLIERFLUX`) sem barra final. */
export function normalizeBase(base: string): string {
  if (!base || base === '/') return '';
  const withLeading = base.startsWith('/') ? base : `/${base}`;
  return withLeading.replace(/\/+$/, '');
}

/** Converte o pathname do navegador (com base) em uma rota da aplicação. */
export function parseRoute(pathname: string, base: string): Route {
  const normalizedBase = normalizeBase(base);
  let path = pathname;

  if (normalizedBase && (path === normalizedBase || path.startsWith(`${normalizedBase}/`))) {
    path = path.slice(normalizedBase.length);
  }

  path = path.replace(/index\.html$/, '');
  const segments = path.split('/').filter(Boolean);

  if (segments.length === 2 && segments[0] === 'projetos') {
    const projectId = segments[1];
    if (projectId && caseStudyIds.has(projectId)) {
      return { kind: 'project', projectId };
    }
  }

  return homeRoute;
}

/** URL pública da home respeitando a base de publicação. */
export function homeHref(base: string): string {
  const normalizedBase = normalizeBase(base);
  return normalizedBase ? `${normalizedBase}/` : '/';
}

/** URL pública de um estudo de caso. Só use para ids existentes. */
export function caseStudyHref(base: string, projectId: string): string {
  return `${homeHref(base)}projetos/${projectId}/`;
}
