import { fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SiteAtmosphere } from '../../src/components/layout/SiteAtmosphere';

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

describe('SiteAtmosphere', () => {
  beforeEach(() => {
    mockReducedMotion(false);
    vi.stubGlobal('CSS', { supports: vi.fn(() => false) });
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      configurable: true,
      value: 2000,
    });
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 1000 });
    Object.defineProperty(window, 'scrollY', { configurable: true, writable: true, value: 0 });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('atualiza --atmosphere-parallax no scroll quando não há scroll-driven CSS nativo', () => {
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      cb(0);
      return 1;
    });

    const { container } = render(
      <SiteAtmosphere>
        <p>Conteúdo</p>
      </SiteAtmosphere>,
    );

    const mesh = container.querySelector('[aria-hidden="true"] span');
    expect(mesh).not.toBeNull();
    if (!(mesh instanceof HTMLElement)) return;
    expect(mesh.style.getPropertyValue('--atmosphere-parallax')).toBe('0.0px');

    Object.defineProperty(window, 'scrollY', { configurable: true, writable: true, value: 500 });
    fireEvent.scroll(window);
    expect(mesh.style.getPropertyValue('--atmosphere-parallax')).toBe('-24.0px');
  });

  it('ignora listener de parallax em prefers-reduced-motion ou com CSS scroll() nativo', () => {
    const addSpy = vi.spyOn(window, 'addEventListener');
    mockReducedMotion(true);
    render(
      <SiteAtmosphere>
        <p>Conteúdo</p>
      </SiteAtmosphere>,
    );
    expect(addSpy).not.toHaveBeenCalledWith('scroll', expect.any(Function), expect.anything());

    addSpy.mockClear();
    mockReducedMotion(false);
    vi.stubGlobal('CSS', { supports: vi.fn(() => true) });
    render(
      <SiteAtmosphere>
        <p>Conteúdo</p>
      </SiteAtmosphere>,
    );
    expect(addSpy).not.toHaveBeenCalledWith('scroll', expect.any(Function), expect.anything());
  });
});
