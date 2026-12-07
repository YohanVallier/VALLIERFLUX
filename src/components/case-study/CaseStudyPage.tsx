import { ArrowLeft, ArrowUpRight, CalendarDays, Clock, Github } from 'lucide-react';
import { findCaseStudy } from '../../content/case-studies';
import { getCaseStudyComponent } from '../../content/case-studies/registry';
import { projectsByLocale } from '../../content/projects';
import { uiCopy } from '../../content/ui';
import { alternateLocale, useLocale } from '../../i18n/locale';
import { caseStudyHref, homeHref } from '../../lib/routes';
import type { Locale } from '../../types/content';
import { CaseStudyGallery } from './CaseStudyGallery';
import { Header } from '../layout/Header';
import { Footer } from '../layout/Footer';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import styles from './CaseStudyPage.module.css';

export interface CaseStudyPageProps {
  projectId: string;
}

const englishMonths = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** Formata apenas a data (sem hora) — determinístico no servidor e no cliente. */
function formatDate(isoDate: string, locale: Locale): string {
  const [year, month, day] = isoDate.split('-');
  const monthName = month ? englishMonths[Number(month) - 1] : undefined;

  if (!year || !day || !month || !monthName) return isoDate;
  return locale === 'en' ? `${monthName} ${Number(day)}, ${year}` : `${day}/${month}/${year}`;
}

export function CaseStudyPage({ projectId }: CaseStudyPageProps) {
  const locale = useLocale();
  const ui = uiCopy[locale];
  const meta = findCaseStudy(projectId, locale);
  const Content = getCaseStudyComponent(projectId, locale);
  const project = projectsByLocale[locale].find((entry) => entry.id === projectId) ?? null;
  const base = import.meta.env.BASE_URL;
  const homeUrl = homeHref(base, locale);
  const alternateHref = caseStudyHref(base, projectId, alternateLocale(locale));

  if (!meta || !Content) {
    return (
      <>
        <Header homeHref={homeUrl} alternateHref={alternateHref} />
        <main id="conteudo" tabIndex={-1}>
          <Container>
            <article className={styles.article} aria-labelledby="estudo-indisponivel-title">
              <a className={styles.back} href={`${homeUrl}#projetos`}>
                <ArrowLeft size={18} aria-hidden="true" />
                {ui.caseStudy.back}
              </a>
              <h1 id="estudo-indisponivel-title" className={styles.title}>
                {ui.caseStudy.unavailableTitle}
              </h1>
              <p className={styles.lead}>{ui.caseStudy.unavailableBody}</p>
            </article>
          </Container>
        </main>
        <Footer homeHref={homeUrl} />
      </>
    );
  }

  return (
    <>
      <Header homeHref={homeUrl} alternateHref={alternateHref} />
      <main id="conteudo" tabIndex={-1}>
        <Container>
          <article className={styles.article} aria-labelledby="estudo-title">
            <a className={styles.back} href={`${homeUrl}#projetos`}>
              <ArrowLeft size={18} aria-hidden="true" />
              {ui.caseStudy.back}
            </a>

            <p className={styles.eyebrow}>
              {ui.caseStudy.eyebrow}
              {project ? ` · ${project.name}` : ''}
            </p>
            <h1 id="estudo-title" className={styles.title}>
              {meta.title}
            </h1>
            <p className={styles.lead}>{meta.description}</p>

            <ul className={styles.meta}>
              <li>
                <CalendarDays size={16} aria-hidden="true" />
                <span className="sr-only">{`${ui.caseStudy.publishedOn} `}</span>
                <time dateTime={meta.publishedAt}>{formatDate(meta.publishedAt, locale)}</time>
              </li>
              <li>
                <Clock size={16} aria-hidden="true" />
                {ui.caseStudy.readingTime(meta.readingMinutes)}
              </li>
              {meta.topics.map((topic) => (
                <li key={topic} className={styles.topic}>
                  {topic}
                </li>
              ))}
            </ul>

            {meta.screenshots?.length ? <CaseStudyGallery screenshots={meta.screenshots} /> : null}

            <div className={styles.prose}>
              <Content />
            </div>

            <div className={styles.cta}>
              {project ? (
                <Button
                  href={project.repositoryUrl}
                  target="_blank"
                  aria-label={ui.caseStudy.repositoryAria(project.name)}
                >
                  <Github size={18} aria-hidden="true" />
                  {ui.caseStudy.viewRepository}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Button>
              ) : null}
              <Button href={`${homeUrl}#contato`} variant="secondary">
                {ui.caseStudy.discuss}
              </Button>
              <Button href={`${homeUrl}#projetos`} variant="secondary">
                {ui.caseStudy.allProjects}
              </Button>
            </div>
          </article>
        </Container>
      </main>
      <Footer homeHref={homeUrl} />
    </>
  );
}
