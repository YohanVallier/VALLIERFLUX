import { ArrowLeft, ArrowUpRight, CalendarDays, Clock, Github } from 'lucide-react';
import { findCaseStudy } from '../../content/case-studies';
import { getCaseStudyComponent } from '../../content/case-studies/registry';
import { projects } from '../../content/projects';
import { homeHref } from '../../lib/routes';
import { Header } from '../layout/Header';
import { Footer } from '../layout/Footer';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import styles from './CaseStudyPage.module.css';

export interface CaseStudyPageProps {
  projectId: string;
}

/** Formata apenas a data (sem hora) — determinístico no servidor e no cliente. */
function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-');
  return year && month && day ? `${day}/${month}/${year}` : isoDate;
}

export function CaseStudyPage({ projectId }: CaseStudyPageProps) {
  const meta = findCaseStudy(projectId);
  const Content = getCaseStudyComponent(projectId);
  const project = projects.find((entry) => entry.id === projectId) ?? null;
  const homeUrl = homeHref(import.meta.env.BASE_URL);

  if (!meta || !Content) {
    return (
      <>
        <Header homeHref={homeUrl} />
        <main id="conteudo" tabIndex={-1}>
          <Container>
            <article className={styles.article} aria-labelledby="estudo-indisponivel-title">
              <a className={styles.back} href={`${homeUrl}#projetos`}>
                <ArrowLeft size={18} aria-hidden="true" />
                Voltar aos projetos
              </a>
              <h1 id="estudo-indisponivel-title" className={styles.title}>
                Estudo de caso indisponível
              </h1>
              <p className={styles.lead}>
                Este estudo de caso não está disponível no momento. Volte aos projetos para escolher
                outro.
              </p>
            </article>
          </Container>
        </main>
        <Footer homeHref={homeUrl} />
      </>
    );
  }

  return (
    <>
      <Header homeHref={homeUrl} />
      <main id="conteudo" tabIndex={-1}>
        <Container>
          <article className={styles.article} aria-labelledby="estudo-title">
            <a className={styles.back} href={`${homeUrl}#projetos`}>
              <ArrowLeft size={18} aria-hidden="true" />
              Voltar aos projetos
            </a>

            <p className={styles.eyebrow}>Estudo de caso{project ? ` · ${project.name}` : ''}</p>
            <h1 id="estudo-title" className={styles.title}>
              {meta.title}
            </h1>
            <p className={styles.lead}>{meta.description}</p>

            <ul className={styles.meta}>
              <li>
                <CalendarDays size={16} aria-hidden="true" />
                <span className="sr-only">Publicado em </span>
                <time dateTime={meta.publishedAt}>{formatDate(meta.publishedAt)}</time>
              </li>
              <li>
                <Clock size={16} aria-hidden="true" />
                {meta.readingMinutes} min de leitura
              </li>
              {meta.topics.map((topic) => (
                <li key={topic} className={styles.topic}>
                  {topic}
                </li>
              ))}
            </ul>

            <div className={styles.prose}>
              <Content />
            </div>

            <div className={styles.cta}>
              {project ? (
                <Button
                  href={project.repositoryUrl}
                  target="_blank"
                  aria-label={`Abrir repositório de ${project.name} no GitHub`}
                >
                  <Github size={18} aria-hidden="true" />
                  Ver repositório
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Button>
              ) : null}
              <Button href={`${homeUrl}#contato`} variant="secondary">
                Falar sobre este projeto
              </Button>
              <Button href={`${homeUrl}#projetos`} variant="secondary">
                Ver todos os projetos
              </Button>
            </div>
          </article>
        </Container>
      </main>
      <Footer homeHref={homeUrl} />
    </>
  );
}
