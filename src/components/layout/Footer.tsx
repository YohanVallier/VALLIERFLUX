import { ArrowUpRight } from 'lucide-react';
import { brandIdentity, siteConfig, siteCopy } from '../../content/site';
import { useLocale } from '../../i18n/locale';
import { Container } from '../ui/Container';
import styles from './Footer.module.css';

export interface FooterProps {
  /** Quando definido, os links apontam para a home nesse caminho (páginas internas). */
  homeHref?: string;
}

export function Footer({ homeHref }: FooterProps = {}) {
  const locale = useLocale();
  const copy = siteCopy[locale];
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
        <p className={styles.owner}>
          {copy.footer.portfolioOf} {siteConfig.owner}.
        </p>
        <a className={styles.back} href={inicioHref}>
          {copy.footer.backToStart} <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </Container>
    </footer>
  );
}
