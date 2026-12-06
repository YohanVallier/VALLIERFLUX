import type { ComponentType } from 'react';

const modules = import.meta.glob<{ default: ComponentType }>('./*.mdx', { eager: true });

/** Retorna o componente MDX compilado no build, ou null se não existir. */
export function getCaseStudyComponent(id: string): ComponentType | null {
  const entry = modules[`./${id}.mdx`];
  return entry?.default ?? null;
}
