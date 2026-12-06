import { ArrowUpRight } from 'lucide-react';
import { brandIdentity, siteConfig } from '../../content/site';
import { Container } from '../ui/Container';
import styles from './Footer.module.css';

export interface FooterProps {
  /** Quando definido, os links apontam para a home nesse caminho (páginas internas). */
  homeHref?: string;
}

export function Footer({ homeHref }: FooterProps = {}) {
  const inicioHref = homeHref ? `${homeHref}#inicio` : '#inicio';
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <div>
          <a className={styles.brand} href={inicioHref}>
            {brandIdentity.wordmark}
          </a>
          <p className={styles.slogan}>{brandIdentity.slogan}</p>
        </div>
        <p className={styles.owner}>Portfólio de {siteConfig.owner}.</p>
        <a className={styles.back} href={inicioHref}>
          Voltar ao início <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </Container>
    </footer>
  );
}
