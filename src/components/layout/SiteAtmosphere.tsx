import { useEffect, useRef, type ReactNode } from 'react';
import styles from './SiteAtmosphere.module.css';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';
const maxParallaxPx = 48;

export interface SiteAtmosphereProps {
  children: ReactNode;
}

/**
 * Envolve o conteúdo abaixo do Hero com uma camada atmosférica decorativa.
 * O wrapper isola o efeito: nada pinta sobre o Hero nem cria scroll horizontal.
 */
export function SiteAtmosphere({ children }: SiteAtmosphereProps) {
  const meshRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    if (
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('animation-timeline', 'scroll()')
    ) {
      return;
    }
    if (typeof window.matchMedia === 'function' && window.matchMedia(reducedMotionQuery).matches) {
      return;
    }

    let frameId = 0;

    const updateParallax = () => {
      frameId = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      const offset = -progress * maxParallaxPx || 0;
      mesh.style.setProperty('--atmosphere-parallax', `${offset.toFixed(1)}px`);
    };

    const handleScroll = () => {
      if (frameId !== 0) return;
      frameId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <div className={styles.wrapper}>
      <div className={styles.layer} aria-hidden="true">
        <div className={styles.stage}>
          <span ref={meshRef} className={styles.mesh} />
          <span className={`${styles.blob} ${styles.blobOne}`} />
          <span className={`${styles.blob} ${styles.blobTwo}`} />
          <span className={`${styles.blob} ${styles.blobThree}`} />
        </div>
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
