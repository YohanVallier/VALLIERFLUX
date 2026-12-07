import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { brandIdentity, siteCopy } from '../../content/site';
import { uiCopy } from '../../content/ui';
import type { SectionId } from '../../types/content';
import { alternateLocale, useLocale } from '../../i18n/locale';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useTheme } from '../../hooks/useTheme';
import { homeHref } from '../../lib/routes';
import { Container } from '../ui/Container';
import styles from './Header.module.css';

const sectionIds = siteCopy.pt.navigation.map(({ id }) => id);
const desktopQuery = '(min-width: 72rem)';

export interface HeaderProps {
  /** Quando definido, os links apontam para a home nesse caminho (páginas internas). */
  homeHref?: string;
  /** Destino explícito do seletor de idioma na página atual. */
  alternateHref?: string;
}

export function Header({ homeHref: homePath, alternateHref }: HeaderProps = {}) {
  const locale = useLocale();
  const copy = siteCopy[locale];
  const ui = uiCopy[locale];
  const sectionHref = (id: SectionId) => (homePath ? `${homePath}#${id}` : `#${id}`);

  const [isOpen, setIsOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const activeSection = useActiveSection(sectionIds);
  const { theme, toggleTheme } = useTheme();

  const themeActionLabel = theme === 'light' ? ui.header.themeDark : ui.header.themeLight;
  const alternate = alternateLocale(locale);
  const languageHref =
    alternateHref ??
    `${homeHref(import.meta.env.BASE_URL, alternate)}#${activeSection ?? sectionIds[0]}`;
  const languageLabel = `${ui.header.language}: ${
    alternate === 'en' ? ui.header.english : ui.header.portuguese
  }`;

  useEffect(() => {
    const media = window.matchMedia(desktopQuery);
    setIsDesktop(media.matches);

    function handleViewportChange(event: MediaQueryListEvent) {
      const focused = document.activeElement;
      setIsDesktop(event.matches);
      if (event.matches && focused === triggerRef.current) {
        navRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
      } else if (!event.matches && focused && navRef.current?.contains(focused)) {
        triggerRef.current?.focus();
      }
      setIsOpen(false);
    }

    media.addEventListener('change', handleViewportChange);
    return () => media.removeEventListener('change', handleViewportChange);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      triggerRef.current?.focus();
      setIsOpen(false);
    }
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  function closeAfterNavigation(id: SectionId) {
    const section = document.getElementById(id);
    const target =
      section?.querySelector<HTMLElement>('h1, h2') ??
      section ??
      document.getElementById('conteudo') ??
      triggerRef.current;

    if (target) {
      if (target !== triggerRef.current) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
    setIsOpen(false);
  }

  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <a
          className={styles.brand}
          href={sectionHref('inicio')}
          onClick={() => closeAfterNavigation('inicio')}
          aria-label={`${brandIdentity.wordmark} — ${ui.header.brandHomeLabel}`}
        >
          <span className={styles.symbol} aria-hidden="true">
            {brandIdentity.symbol}
          </span>
          <span>
            VALLIER<span className={styles.accent}>.</span>FLUX
          </span>
        </a>
        <div className={styles.actions}>
          <a
            className={styles.locale}
            href={languageHref}
            hrefLang={alternate === 'en' ? 'en' : 'pt-BR'}
            lang={alternate === 'en' ? 'en' : 'pt-BR'}
            aria-label={languageLabel}
            title={languageLabel}
          >
            {alternate === 'en' ? 'EN' : 'PT'}
          </a>
          <button
            type="button"
            className={styles.theme}
            aria-label={themeActionLabel}
            title={themeActionLabel}
            onClick={toggleTheme}
          >
            {theme === 'light' ? (
              <Moon aria-hidden="true" size={20} strokeWidth={1.75} />
            ) : (
              <Sun aria-hidden="true" size={20} strokeWidth={1.75} />
            )}
          </button>
          <button
            ref={triggerRef}
            type="button"
            className={styles.toggle}
            aria-expanded={isOpen}
            aria-controls={isDesktop ? undefined : 'primary-navigation'}
            aria-label={isOpen ? ui.header.closeMenu : ui.header.openMenu}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
          </button>
        </div>
        <nav
          ref={navRef}
          id="primary-navigation"
          className={styles.navigation}
          data-open={isOpen}
          inert={!isDesktop && !isOpen}
          aria-label={ui.header.navigationLabel}
          onBlur={(event) => {
            if (
              !event.currentTarget.contains(event.relatedTarget) &&
              event.relatedTarget !== triggerRef.current
            ) {
              setIsOpen(false);
            }
          }}
        >
          <ul>
            {copy.navigation.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={sectionHref(id)}
                  aria-current={activeSection === id ? 'location' : undefined}
                  onClick={() => closeAfterNavigation(id)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
