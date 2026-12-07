import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowDownRight, Github, Linkedin, Terminal } from 'lucide-react';
import { brandIdentity, siteCopy } from '../../content/site';
import { uiCopy } from '../../content/ui';
import { useLocale } from '../../i18n/locale';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { HeroBackdrop } from './HeroBackdrop';
import { IconLink } from '../ui/IconLink';
import styles from './Hero.module.css';

export function Hero() {
  const locale = useLocale();
  const copy = siteCopy[locale];
  const ui = uiCopy[locale];
  const terminal = ui.hero.terminal;
  const [cycle, setCycle] = useState(0);
  const [codeValue, dataValue, automationValue] = terminal.values;
  const codeLine = `code: '${codeValue}',`;
  const dataLine = `data: '${dataValue}',`;
  const automationLine = `automation: '${automationValue}'`;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setCycle((c) => c + 1), 3_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="inicio" className={styles.hero} aria-labelledby="inicio-title">
      <HeroBackdrop />
      <Container className={styles.layout}>
        <div className={styles.copy}>
          <p className={styles.slogan}>{brandIdentity.slogan}</p>
          <p className={styles.identity}>{copy.hero.professionalIdentity}</p>
          <h1 id="inicio-title">{copy.hero.title}</h1>
          <p className={styles.subtitle}>{copy.hero.subtitle}</p>
          <p className={styles.name}>{copy.hero.owner}</p>
          <div className={styles.actions}>
            <Button href={copy.hero.primaryAction.href}>
              {copy.hero.primaryAction.label}
              <ArrowDownRight aria-hidden="true" />
            </Button>
            <Button href={copy.hero.secondaryAction.href} variant="secondary">
              {copy.hero.secondaryAction.label}
            </Button>
          </div>
          <div className={styles.socials}>
            {copy.socialLinks.map((link) => (
              <IconLink
                key={link.id}
                href={link.href}
                label={link.label}
                target="_blank"
                icon={link.id === 'github' ? Github : Linkedin}
              />
            ))}
            <span>{ui.hero.socialsLead}</span>
          </div>
        </div>
        <div className={styles.visual} aria-hidden="true">
          <div className={styles.orbit} />
          <div className={styles.terminal}>
            <div className={styles.toolbar}>
              <span className={styles.dots}>● ● ●</span>
              <span>{terminal.toolbar}</span>
              <Terminal size={16} />
            </div>
            <div className={styles.code}>
              <div key={cycle}>
                <p
                  style={{ '--chars': terminal.comment.length, '--delay': '0ms' } as CSSProperties}
                >
                  <span className={styles.comment}>{terminal.comment}</span>
                </p>
                <p style={{ '--chars': 14, '--delay': '650ms' } as CSSProperties}>
                  <span className={styles.keyword}>const</span> flux = {'{'}
                </p>
                <p
                  className={styles.indent}
                  style={{ '--chars': codeLine.length, '--delay': '1300ms' } as CSSProperties}
                >
                  code: <span className={styles.string}>'{codeValue}'</span>,
                </p>
                <p
                  className={styles.indent}
                  style={{ '--chars': dataLine.length, '--delay': '1750ms' } as CSSProperties}
                >
                  data: <span className={styles.string}>'{dataValue}'</span>,
                </p>
                <p
                  className={styles.indent}
                  style={{ '--chars': automationLine.length, '--delay': '2200ms' } as CSSProperties}
                >
                  automation: <span className={styles.string}>'{automationValue}'</span>
                </p>
                <p style={{ '--chars': 2, '--delay': '2700ms' } as CSSProperties}>{'};'}</p>
              </div>
              <div className={styles.pipeline}>
                <span>{terminal.pipeline[0]}</span>
                <span className={styles.arrow}>→</span>
                <span>{terminal.pipeline[1]}</span>
                <span className={styles.arrow}>→</span>
                <span>{terminal.pipeline[2]}</span>
              </div>
              <p className={styles.prompt}>
                › CODE. DATA. AUTOMATION.<span className={styles.cursor}>_</span>
              </p>
            </div>
          </div>
          <div className={styles.badge}>
            VF <span>{terminal.badge}</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
