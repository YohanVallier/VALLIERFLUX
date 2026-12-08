import { ArrowRight, ArrowUpRight, FolderGit2 } from 'lucide-react';
import type { Project } from '../../types/content';
import { projectVerificationLabels } from '../../content/projects';
import { findCaseStudy } from '../../content/case-studies';
import { uiCopy } from '../../content/ui';
import { useLocale } from '../../i18n/locale';
import { caseStudyHref } from '../../lib/routes';
import { updateSpotlight } from '../../lib/spotlight';
import { Button } from '../ui/Button';
import styles from './ProjectCard.module.css';

export interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const locale = useLocale();
  const ui = uiCopy[locale].projects;
  const titleId = `project-${project.id}-title`;
  const unknown = ui.unknownField;
  const caseStudy = findCaseStudy(project.id, locale);
  const studyHref = caseStudy ? caseStudyHref(import.meta.env.BASE_URL, project.id, locale) : null;
  return (
    <article className={styles.card} aria-labelledby={titleId} onPointerMove={updateSpotlight}>
      <div className={styles.top}>
        <FolderGit2 size={28} aria-hidden="true" />
        <span>
          {project.verificationStatus === 'verified' ? ui.verifiedSources : ui.pendingSources}
        </span>
      </div>
      <h3 id={titleId}>{project.name}</h3>
      <p className={styles.notice}>
        {ui.studyNotice} {projectVerificationLabels[locale][project.verificationStatus]}
      </p>
      <p className={styles.summary}>{project.summary || unknown}</p>
      <dl className={styles.details}>
        {project.problem ? (
          <div>
            <dt>{ui.problem}</dt>
            <dd>{project.problem}</dd>
          </div>
        ) : null}
        {project.technologies.length ? (
          <div>
            <dt>{ui.technologies}</dt>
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
            <dt>{ui.features}</dt>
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
            <dt>{ui.highlight}</dt>
            <dd>{project.technicalHighlight}</dd>
          </div>
        ) : null}
      </dl>
      {!project.problem &&
      !project.technologies.length &&
      !project.features.length &&
      !project.technicalHighlight ? (
        <p className={styles.verificationNote}>{ui.pendingDetails}</p>
      ) : null}
      <div className={styles.actions}>
        {studyHref && caseStudy ? (
          <Button href={studyHref} aria-label={ui.readCaseStudyAria(project.name)}>
            {ui.readCaseStudy}
            <ArrowRight aria-hidden="true" />
          </Button>
        ) : null}
        <Button
          href={project.repositoryUrl}
          target="_blank"
          variant="secondary"
          aria-label={`${ui.repository}: ${project.name}`}
        >
          {ui.repository}
          <ArrowUpRight aria-hidden="true" />
        </Button>
      </div>
    </article>
  );
}
