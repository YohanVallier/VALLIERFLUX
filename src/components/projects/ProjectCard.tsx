import { ArrowRight, ArrowUpRight, FolderGit2 } from 'lucide-react';
import type { Project } from '../../types/content';
import { projectsContent, projectVerificationLabels } from '../../content/projects';
import { findCaseStudy } from '../../content/case-studies';
import { caseStudyHref } from '../../lib/routes';
import { Button } from '../ui/Button';
import styles from './ProjectCard.module.css';

export interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const titleId = `project-${project.id}-title`;
  const unknown = projectsContent.unknownFieldLabel;
  const caseStudy = findCaseStudy(project.id);
  const studyHref = caseStudy ? caseStudyHref(import.meta.env.BASE_URL, project.id) : null;
  return (
    <article className={styles.card} aria-labelledby={titleId}>
      <div className={styles.top}>
        <FolderGit2 size={28} aria-hidden="true" />
        <span>
          {project.verificationStatus === 'verified' ? 'Fontes revisadas' : 'Revisão de fontes'}
        </span>
      </div>
      <h3 id={titleId}>{project.name}</h3>
      <p className={styles.notice}>
        {projectsContent.studyNotice} {projectVerificationLabels[project.verificationStatus]}
      </p>
      <p className={styles.summary}>{project.summary || unknown}</p>
      <dl className={styles.details}>
        {project.problem ? (
          <div>
            <dt>Problema que resolve</dt>
            <dd>{project.problem}</dd>
          </div>
        ) : null}
        {project.technologies.length ? (
          <div>
            <dt>Tecnologias</dt>
            <dd>
              <ul className={styles.tags}>
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </dd>
          </div>
        ) : null}
        {project.features.length ? (
          <div>
            <dt>Principais funcionalidades</dt>
            <dd>
              <ul className={styles.features}>
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </dd>
          </div>
        ) : null}
        {project.technicalHighlight ? (
          <div>
            <dt>Diferencial técnico</dt>
            <dd>{project.technicalHighlight}</dd>
          </div>
        ) : null}
      </dl>
      {!project.problem &&
      !project.technologies.length &&
      !project.features.length &&
      !project.technicalHighlight ? (
        <p className={styles.verificationNote}>
          Os detalhes técnicos deste repositório estão em verificação.
        </p>
      ) : null}
      <div className={styles.actions}>
        {studyHref && caseStudy ? (
          <Button href={studyHref} aria-label={`Ler estudo de caso: ${project.name}`}>
            Ler estudo de caso
            <ArrowRight aria-hidden="true" />
          </Button>
        ) : null}
        <Button
          href={project.repositoryUrl}
          target="_blank"
          variant="secondary"
          aria-label={`${projectsContent.repositoryActionLabel}: ${project.name}`}
        >
          {projectsContent.repositoryActionLabel}
          <ArrowUpRight aria-hidden="true" />
        </Button>
      </div>
    </article>
  );
}
