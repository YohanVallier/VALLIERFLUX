import {
  AppWindow,
  ChartNoAxesCombined,
  Component,
  FileCode,
  ListChecks,
  PanelsTopLeft,
  Plug,
  ScanSearch,
  Workflow,
  Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { servicesCopy, type ServiceContent } from '../../content/services';
import { uiCopy } from '../../content/ui';
import { useLocale } from '../../i18n/locale';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { useReveal } from '../../hooks/useReveal';
import { updateSpotlight } from '../../lib/spotlight';
import styles from './Services.module.css';

type ServiceIconId = ServiceContent['iconId'];

const serviceIcons = {
  'chart-no-axes-combined': ChartNoAxesCombined,
  'file-code': FileCode,
  workflow: Workflow,
  'scan-search': ScanSearch,
  plug: Plug,
  'app-window': AppWindow,
  'panels-top-left': PanelsTopLeft,
  wrench: Wrench,
  component: Component,
  'list-checks': ListChecks,
} satisfies Record<ServiceIconId, LucideIcon>;

function resolveServiceIcon(iconId: string): LucideIcon {
  const entry = Object.entries(serviceIcons).find(([id]) => id === iconId);
  return entry?.[1] ?? Component;
}

export function Services() {
  const locale = useLocale();
  const copy = servicesCopy[locale];
  const ui = uiCopy[locale];
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="servicos" className={styles.section} aria-labelledby="servicos-title">
      <Container>
        <SectionHeading
          id="servicos-title"
          eyebrow={ui.services.eyebrow}
          title={copy.content.title}
          description={copy.content.description}
        />
        <div ref={ref} className={styles.grid}>
          {copy.services.map((service) => {
            const Icon = resolveServiceIcon(service.iconId);
            return (
              <article className={styles.card} key={service.id} onPointerMove={updateSpotlight}>
                <span className={styles.icon}>
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            );
          })}
        </div>
        <div className={styles.cta}>
          <p className={styles.ctaText}>{ui.services.cta}</p>
          <Button href="#contato" variant="secondary">
            {ui.services.ctaButton}
          </Button>
        </div>
      </Container>
    </section>
  );
}
