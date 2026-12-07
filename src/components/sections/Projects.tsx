import { projectsByLocale, projectsContent } from '../../content/projects';
import { uiCopy } from '../../content/ui';
import { useLocale } from '../../i18n/locale';
import { ProjectCard } from '../projects/ProjectCard';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { useReveal } from '../../hooks/useReveal';
import styles from './Projects.module.css';

export function Projects() {
  const locale = useLocale();
  const copy = projectsContent[locale];
  const projects = projectsByLocale[locale];
  const ui = uiCopy[locale];
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="projetos" className={styles.section} aria-labelledby="projetos-title">
      <Container>
        <SectionHeading
          id="projetos-title"
          eyebrow={ui.projects.eyebrow}
          title={copy.title}
          description={copy.description}
        />
        <div ref={ref} className={styles.grid}>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
