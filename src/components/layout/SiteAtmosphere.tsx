import type { ReactNode } from 'react';
import styles from './SiteAtmosphere.module.css';

export interface SiteAtmosphereProps {
  children: ReactNode;
}

/**
 * Envolve o conteúdo abaixo do Hero com uma camada atmosférica decorativa.
 * O wrapper isola o efeito: nada pinta sobre o Hero nem cria scroll horizontal.
 */
export function SiteAtmosphere({ children }: SiteAtmosphereProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.layer} aria-hidden="true">
        <div className={styles.stage}>
          <span className={`${styles.blob} ${styles.blobOne}`} />
          <span className={`${styles.blob} ${styles.blobTwo}`} />
          <span className={`${styles.blob} ${styles.blobThree}`} />
        </div>
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
