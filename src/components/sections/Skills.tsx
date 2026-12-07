import { useMemo } from 'react';
import { skillCategories, skillsContent } from '../../content/skills';
import { uiCopy } from '../../content/ui';
import { useLocale } from '../../i18n/locale';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { TechIcon } from '../ui/TechIcon';
import { useReveal } from '../../hooks/useReveal';
import { SkillMarquee } from './SkillMarquee';
import styles from './Skills.module.css';

export function Skills() {
  const locale = useLocale();
  const copy = skillsContent[locale];
  const categories = skillCategories[locale];
  const ui = uiCopy[locale];
  const ref = useReveal<HTMLDivElement>();
  const stackItems = useMemo(() => {
    const seen = new Set<string>();
    return categories
      .flatMap((category) => category.items)
      .filter((item) => {
        if (seen.has(item.name)) return false;
        seen.add(item.name);
        return true;
      });
  }, [categories]);
  return (
    <section id="habilidades" className={styles.section} aria-labelledby="habilidades-title">
      <Container>
        <SectionHeading
          id="habilidades-title"
          eyebrow={ui.skills.eyebrow}
          title={copy.title}
          description={copy.description}
        />
        <SkillMarquee items={stackItems} />
        <div className={styles.grid} ref={ref}>
          {categories.map((category) => (
            <article className={styles.card} key={category.id}>
              <h3>{category.title}</h3>
              <ul>
                {category.items.map((item) => (
                  <li key={item.name}>
                    <TechIcon name={item.name} iconId={item.iconId} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className={styles.note}>{copy.additionalInterest}</p>
      </Container>
    </section>
  );
}
