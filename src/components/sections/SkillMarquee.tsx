import type { SkillCategory } from '../../types/content';
import { TechIcon } from '../ui/TechIcon';
import styles from './SkillMarquee.module.css';

export interface SkillMarqueeProps {
  items: SkillCategory['items'];
}

/**
 * Faixa decorativa com a stack. A segunda lista é uma cópia exata da primeira
 * (aria-hidden) para o loop de -50% não ter salto.
 */
export function SkillMarquee({ items }: SkillMarqueeProps) {
  return (
    <div className={styles.marquee}>
      <div className={styles.track}>
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.name} className={styles.item}>
              <TechIcon name={item.name} iconId={item.iconId} />
            </li>
          ))}
        </ul>
        <ul className={styles.list} aria-hidden="true">
          {items.map((item) => (
            <li key={`duplicate-${item.name}`} className={styles.item}>
              <TechIcon name={item.name} iconId={item.iconId} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
