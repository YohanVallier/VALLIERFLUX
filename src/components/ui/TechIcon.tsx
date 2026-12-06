import {
  BarChart3,
  Brain,
  Braces,
  CheckCircle2,
  Code2,
  Database,
  FileSpreadsheet,
  Globe,
  Layout,
  PieChart,
  Plug,
  Server,
  Workflow,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import cssIconUrl from '../../assets/tech-icons/css.svg';
import gitIconUrl from '../../assets/tech-icons/git.svg';
import githubIconUrl from '../../assets/tech-icons/github.svg';
import html5IconUrl from '../../assets/tech-icons/html5.svg';
import javascriptIconUrl from '../../assets/tech-icons/javascript.svg';
import n8nIconUrl from '../../assets/tech-icons/n8n.svg';
import numpyIconUrl from '../../assets/tech-icons/numpy.svg';
import pandasIconUrl from '../../assets/tech-icons/pandas.svg';
import pythonIconUrl from '../../assets/tech-icons/python.svg';
import reactIconUrl from '../../assets/tech-icons/react.svg';
import wordpressIconUrl from '../../assets/tech-icons/wordpress.svg';
import styles from './TechIcon.module.css';

export interface TechIconProps {
  iconId: string | null;
  name: string;
  className?: string;
}

const SVG_ICONS: Record<string, string> = {
  css: cssIconUrl,
  git: gitIconUrl,
  github: githubIconUrl,
  html5: html5IconUrl,
  javascript: javascriptIconUrl,
  n8n: n8nIconUrl,
  numpy: numpyIconUrl,
  pandas: pandasIconUrl,
  python: pythonIconUrl,
  react: reactIconUrl,
  wordpress: wordpressIconUrl,
};

interface LucideEntry {
  Icon: LucideIcon;
  color: string;
}

const LUCIDE_ICONS: Record<string, LucideEntry> = {
  'bar-chart-3': { Icon: BarChart3, color: '#3b82f6' },
  'brain': { Icon: Brain, color: '#8b5cf6' },
  'check-circle-2': { Icon: CheckCircle2, color: '#22c55e' },
  'code-2': { Icon: Code2, color: '#6366f1' },
  'database': { Icon: Database, color: '#0ea5e9' },
  'file-spreadsheet': { Icon: FileSpreadsheet, color: '#217346' },
  'globe': { Icon: Globe, color: '#10b981' },
  'layout': { Icon: Layout, color: '#ec4899' },
  'pie-chart': { Icon: PieChart, color: '#f2c811' },
  'plug': { Icon: Plug, color: '#f59e0b' },
  'server': { Icon: Server, color: '#64748b' },
  'workflow': { Icon: Workflow, color: '#06b6d4' },
};

/** O rótulo textual é sempre renderizado; o desenho é decorativo. */
export function TechIcon({ iconId, name, className }: TechIconProps) {
  const key = iconId?.trim().toLowerCase() ?? '';
  const svgUrl = SVG_ICONS[key];
  const lucideEntry = LUCIDE_ICONS[key];
  const LucideIcon = lucideEntry?.Icon;

  return (
    <span className={[styles.technology, className].filter(Boolean).join(' ')}>
      <span className={styles.symbol} aria-hidden="true">
        {svgUrl ? (
          <img src={svgUrl} width={24} height={24} alt="" />
        ) : LucideIcon ? (
          <LucideIcon size={22} strokeWidth={1.75} focusable={false} color={lucideEntry.color} />
        ) : (
          <Braces size={22} strokeWidth={1.75} focusable={false} color="var(--color-primary-light)" />
        )}
      </span>
      <span className={styles.name}>{name}</span>
    </span>
  );
}
