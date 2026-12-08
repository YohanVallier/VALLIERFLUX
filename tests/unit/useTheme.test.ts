import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { applyTheme } from '../../src/hooks/useTheme';

function mockReducedMotion(matches: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({
      matches,
      media: '(prefers-reduced-motion: reduce)',
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
}

describe('applyTheme', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    delete document.documentElement.dataset.theme;
    delete document.documentElement.dataset.themeTransition;
    mockReducedMotion(false);
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
    delete document.documentElement.dataset.theme;
    delete document.documentElement.dataset.themeTransition;
  });

  it('ativa data-theme-transition apenas quando animate=true e limpa após o tempo', () => {
    applyTheme('light');
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(document.documentElement.dataset.themeTransition).toBeUndefined();

    applyTheme('dark', { animate: true });
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(document.documentElement.dataset.themeTransition).toBe('active');

    vi.advanceTimersByTime(280);
    expect(document.documentElement.dataset.themeTransition).toBeUndefined();
  });

  it('não ativa transição quando prefers-reduced-motion está ativo', () => {
    mockReducedMotion(true);
    applyTheme('light', { animate: true });
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(document.documentElement.dataset.themeTransition).toBeUndefined();
  });
});
