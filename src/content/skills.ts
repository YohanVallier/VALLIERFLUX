import type { Evidence, Locale, SkillCategory } from '../types/content';

export const skillsContent: Record<
  Locale,
  { title: string; description: string; additionalInterest: string }
> = {
  pt: {
    title: 'Habilidades em construção contínua',
    description:
      'Tecnologias, ferramentas e áreas de atuação e aprendizado. A apresentação não representa níveis de domínio ou especialização.',
    additionalInterest: 'Desenvolvimento mobile como área de interesse e desenvolvimento.',
  },
  en: {
    title: 'Skills in continuous development',
    description:
      'Technologies, tools and areas of practice and learning. This presentation does not represent proficiency levels or specialization.',
    additionalInterest: 'Mobile development as an area of interest and development.',
  },
};

/**
 * iconId identifica um asset local a ser entregue pela camada visual.
 * null solicita ícone genérico. Sempre preservar o nome textual e oferecer
 * fallback para identificadores ainda sem asset; não buscar SVGs em runtime.
 */
export const skillCategories: Record<Locale, SkillCategory[]> = {
  pt: [
    {
      id: 'data-science',
      title: 'Data Science',
      items: [
        { name: 'Python', iconId: 'python' },
        { name: 'Pandas', iconId: 'pandas' },
        { name: 'NumPy', iconId: 'numpy' },
        { name: 'Análise e tratamento de dados', iconId: 'bar-chart-3' },
        { name: 'Power BI', iconId: 'pie-chart' },
        { name: 'Excel', iconId: 'file-spreadsheet' },
        { name: 'Machine Learning em desenvolvimento', iconId: 'brain' },
      ],
    },
    {
      id: 'automation-integrations',
      title: 'Automação e Integrações',
      items: [
        { name: 'Automação de processos', iconId: 'workflow' },
        { name: 'n8n', iconId: 'n8n' },
        { name: 'Web Scraping', iconId: 'globe' },
        { name: 'Integrações e APIs', iconId: 'plug' },
        { name: 'OpenPyXL', iconId: 'file-spreadsheet' },
      ],
    },
    {
      id: 'frontend',
      title: 'Front-end',
      items: [
        { name: 'HTML', iconId: 'html5' },
        { name: 'CSS', iconId: 'css' },
        { name: 'JavaScript', iconId: 'javascript' },
        { name: 'React', iconId: 'react' },
        { name: 'Landing Pages', iconId: 'layout' },
      ],
    },
    {
      id: 'backend',
      title: 'Back-end',
      items: [
        { name: 'Python', iconId: 'python' },
        { name: 'Desenvolvimento de aplicações web', iconId: 'code-2' },
      ],
    },
    {
      id: 'databases',
      title: 'Banco de Dados',
      items: [
        { name: 'SQL', iconId: 'database' },
        { name: 'Bancos de dados', iconId: 'database' },
      ],
    },
    {
      id: 'tools-infrastructure',
      title: 'Ferramentas e Infraestrutura',
      items: [
        { name: 'Git', iconId: 'git' },
        { name: 'GitHub', iconId: 'github' },
        { name: 'WordPress', iconId: 'wordpress' },
        { name: 'Infraestrutura básica', iconId: 'server' },
        { name: 'QA e testes de software', iconId: 'check-circle-2' },
      ],
    },
  ],
  en: [
    {
      id: 'data-science',
      title: 'Data Science',
      items: [
        { name: 'Python', iconId: 'python' },
        { name: 'Pandas', iconId: 'pandas' },
        { name: 'NumPy', iconId: 'numpy' },
        { name: 'Data analysis and cleaning', iconId: 'bar-chart-3' },
        { name: 'Power BI', iconId: 'pie-chart' },
        { name: 'Excel', iconId: 'file-spreadsheet' },
        { name: 'Machine Learning in progress', iconId: 'brain' },
      ],
    },
    {
      id: 'automation-integrations',
      title: 'Automation and Integrations',
      items: [
        { name: 'Process automation', iconId: 'workflow' },
        { name: 'n8n', iconId: 'n8n' },
        { name: 'Web Scraping', iconId: 'globe' },
        { name: 'APIs and integrations', iconId: 'plug' },
        { name: 'OpenPyXL', iconId: 'file-spreadsheet' },
      ],
    },
    {
      id: 'frontend',
      title: 'Front-end',
      items: [
        { name: 'HTML', iconId: 'html5' },
        { name: 'CSS', iconId: 'css' },
        { name: 'JavaScript', iconId: 'javascript' },
        { name: 'React', iconId: 'react' },
        { name: 'Landing Pages', iconId: 'layout' },
      ],
    },
    {
      id: 'backend',
      title: 'Back-end',
      items: [
        { name: 'Python', iconId: 'python' },
        { name: 'Web application development', iconId: 'code-2' },
      ],
    },
    {
      id: 'databases',
      title: 'Databases',
      items: [
        { name: 'SQL', iconId: 'database' },
        { name: 'Databases', iconId: 'database' },
      ],
    },
    {
      id: 'tools-infrastructure',
      title: 'Tools and Infrastructure',
      items: [
        { name: 'Git', iconId: 'git' },
        { name: 'GitHub', iconId: 'github' },
        { name: 'WordPress', iconId: 'wordpress' },
        { name: 'Basic infrastructure', iconId: 'server' },
        { name: 'QA and software testing', iconId: 'check-circle-2' },
      ],
    },
  ],
};

export const skillsEvidence: Evidence[] = [
  {
    sourceType: 'user_context',
    sourceUrl: null,
    commitSha: null,
    checkedAt: null,
    notes:
      'Competências e agrupamento fornecidos no contexto e na arquitetura. Não representam certificação, senioridade ou domínio avançado. Nenhuma tecnologia específica foi associada ao interesse em desenvolvimento mobile.',
  },
];
