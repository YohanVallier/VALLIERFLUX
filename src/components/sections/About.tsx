import { Braces } from 'lucide-react';
import { profileCopy } from '../../content/profile';
import { uiCopy } from '../../content/ui';
import { useLocale } from '../../i18n/locale';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { useReveal } from '../../hooks/useReveal';
import styles from './About.module.css';

export function About() {
  const locale = useLocale();
  const copy = profileCopy[locale];
  const ui = uiCopy[locale];
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="sobre" className={styles.section} aria-labelledby="sobre-title">
      <Container>
        <SectionHeading id="sobre-title" eyebrow={ui.about.eyebrow} title={copy.title} />
        <div ref={ref} className={styles.layout}>
          <div className={styles.statement}>
            <Braces size={36} aria-hidden="true" />
            <p>
              {ui.about.statementFirst}
              <br />
              <span>{ui.about.statementSecond}</span>
            </p>
          </div>
          <div className={styles.text}>
            {copy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
