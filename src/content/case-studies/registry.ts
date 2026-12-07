import type { ComponentType } from 'react';
import type { Locale } from '../../types/content';

const ptModules = import.meta.glob<{ default: ComponentType }>('./*.mdx', { eager: true });
const enModules = import.meta.glob<{ default: ComponentType }>('./en/*.mdx', { eager: true });

/** Retorna o componente MDX compilado no build, ou null se não existir. */
export function getCaseStudyComponent(id: string, locale: Locale = 'pt'): ComponentType | null {
  const modules = locale === 'en' ? enModules : ptModules;
  const key = locale === 'en' ? `./en/${id}.mdx` : `./${id}.mdx`;
  return modules[key]?.default ?? null;
}
