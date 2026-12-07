import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

export const themeStorageKey = 'vallierflux-theme';

const lightSchemeQuery = '(prefers-color-scheme: light)';

function isTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'dark';
}

function readStoredTheme(): Theme | null {
  try {
    const stored = window.localStorage.getItem(themeStorageKey);
    return isTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

function systemTheme(): Theme {
  return window.matchMedia(lightSchemeQuery).matches ? 'light' : 'dark';
}

function currentTheme(): Theme {
  if (typeof document === 'undefined') return 'dark';
  const applied = document.documentElement.dataset.theme;
  if (applied === 'light' || applied === 'dark') return applied;
  return systemTheme();
}

/** Aplica o tema no documento e atualiza a cor da barra do navegador. */
export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'light' ? '#F7F5FB' : '#08060D');
  }
}

export function useTheme() {
  // O HTML pré-renderizado não conhece a preferência do visitante; o estado
  // inicial precisa ser determinístico para a hidratação e é sincronizado
  // com o atributo aplicado pelo script de inicialização logo em seguida.
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    setTheme(currentTheme());
  }, []);

  useEffect(() => {
    const media = window.matchMedia(lightSchemeQuery);

    function handleChange(event: MediaQueryListEvent) {
      if (readStoredTheme()) return;
      const next: Theme = event.matches ? 'light' : 'dark';
      applyTheme(next);
      setTheme(next);
    }

    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next: Theme = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        window.localStorage.setItem(themeStorageKey, next);
      } catch {
        // Armazenamento indisponível: o tema vale apenas para esta visita.
      }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
