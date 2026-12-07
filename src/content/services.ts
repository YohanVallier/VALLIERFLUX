import type { Evidence, Locale } from '../types/content';

/** Identificadores correspondem a ícones nomeados do Lucide, não a marcas. */
export interface ServiceContent {
  id: string;
  title: string;
  description: string;
  iconId:
    | 'chart-no-axes-combined'
    | 'file-code'
    | 'workflow'
    | 'scan-search'
    | 'plug'
    | 'app-window'
    | 'panels-top-left'
    | 'wrench'
    | 'component'
    | 'list-checks';
}

interface ServicesCopy {
  content: { title: string; description: string };
  services: ServiceContent[];
}

export const servicesCopy: Record<Locale, ServicesCopy> = {
  pt: {
    content: {
      title: 'Soluções que podemos desenvolver',
      description:
        'Possibilidades de colaboração em dados, automação e desenvolvimento web. Cada projeto começa pela avaliação das necessidades e definição de um escopo compatível.',
    },
    services: [
      {
        id: 'data-analysis',
        title: 'Análise e tratamento de dados',
        description:
          'Organização, limpeza e consolidação de dados para apoiar análises, planilhas e indicadores.',
        iconId: 'chart-no-axes-combined',
      },
      {
        id: 'python-automation',
        title: 'Automação de processos com Python',
        description:
          'Scripts para tarefas repetitivas e manipulação de arquivos e planilhas, conforme o processo definido.',
        iconId: 'file-code',
      },
      {
        id: 'n8n-workflows',
        title: 'Automação de workflows com n8n',
        description:
          'Criação de fluxos automatizados no n8n para conectar ferramentas, integrar APIs e webhooks e reduzir tarefas operacionais repetitivas.',
        iconId: 'workflow',
      },
      {
        id: 'web-scraping',
        title: 'Web Scraping',
        description:
          'Coleta e organização de informações públicas, respeitando permissões, termos e limites das fontes.',
        iconId: 'scan-search',
      },
      {
        id: 'api-integration',
        title: 'Integração de APIs',
        description:
          'Conexão entre aplicações e serviços para troca de dados conforme seus contratos e permissões.',
        iconId: 'plug',
      },
      {
        id: 'web-applications',
        title: 'Desenvolvimento de aplicações web',
        description:
          'Construção de funcionalidades e aplicações web com escopo definido em conjunto.',
        iconId: 'app-window',
      },
      {
        id: 'landing-pages',
        title: 'Criação de Landing Pages',
        description:
          'Páginas responsivas para apresentar uma marca, serviço ou projeto com clareza.',
        iconId: 'panels-top-left',
      },
      {
        id: 'wordpress',
        title: 'Desenvolvimento e ajustes WordPress',
        description:
          'Ajustes, manutenção e desenvolvimento de páginas em sites WordPress conforme a estrutura existente.',
        iconId: 'wrench',
      },
      {
        id: 'react-interfaces',
        title: 'Desenvolvimento de interfaces React',
        description:
          'Interfaces com componentes reutilizáveis, atenção à responsividade e integração com APIs.',
        iconId: 'component',
      },
      {
        id: 'software-qa',
        title: 'Testes e QA',
        description:
          'Verificação de funcionalidades, identificação de problemas e registro de cenários de teste.',
        iconId: 'list-checks',
      },
      {
        id: 'desenvolvimento-mobile',
        iconId: 'app-window',
        title: 'Desenvolvimento mobile',
        description:
          'Desenvolvimento de aplicações mobile com foco em usabilidade, interfaces funcionais e integração com APIs e serviços digitais.',
      },
    ],
  },
  en: {
    content: {
      title: 'Solutions we can build',
      description:
        'Possibilities for collaboration in data, automation and web development. Every project starts by assessing needs and defining a scope that fits.',
    },
    services: [
      {
        id: 'data-analysis',
        title: 'Data analysis and cleaning',
        description:
          'Organizing, cleaning and consolidating data to support analyses, spreadsheets and indicators.',
        iconId: 'chart-no-axes-combined',
      },
      {
        id: 'python-automation',
        title: 'Process automation with Python',
        description:
          'Scripts for repetitive tasks and file and spreadsheet handling, following the defined process.',
        iconId: 'file-code',
      },
      {
        id: 'n8n-workflows',
        title: 'Workflow automation with n8n',
        description:
          'Building automated n8n workflows to connect tools, integrate APIs and webhooks and reduce repetitive operational tasks.',
        iconId: 'workflow',
      },
      {
        id: 'web-scraping',
        title: 'Web Scraping',
        description:
          'Collecting and organizing public information while respecting permissions, terms and limits of the sources.',
        iconId: 'scan-search',
      },
      {
        id: 'api-integration',
        title: 'API integration',
        description:
          'Connecting applications and services to exchange data according to their contracts and permissions.',
        iconId: 'plug',
      },
      {
        id: 'web-applications',
        title: 'Web application development',
        description: 'Building features and web applications with a scope defined together.',
        iconId: 'app-window',
      },
      {
        id: 'landing-pages',
        title: 'Landing page creation',
        description: 'Responsive pages to present a brand, service or project clearly.',
        iconId: 'panels-top-left',
      },
      {
        id: 'wordpress',
        title: 'WordPress development and adjustments',
        description:
          'Adjustments, maintenance and page development on WordPress sites according to the existing structure.',
        iconId: 'wrench',
      },
      {
        id: 'react-interfaces',
        title: 'React interface development',
        description:
          'Interfaces with reusable components, attention to responsiveness and API integration.',
        iconId: 'component',
      },
      {
        id: 'software-qa',
        title: 'Testing and QA',
        description: 'Feature verification, issue identification and test scenario documentation.',
        iconId: 'list-checks',
      },
      {
        id: 'desenvolvimento-mobile',
        iconId: 'app-window',
        title: 'Mobile development',
        description:
          'Mobile application development focused on usability, functional interfaces and integration with APIs and digital services.',
      },
    ],
  },
};

export const servicesEvidence: Evidence[] = [
  {
    sourceType: 'user_context',
    sourceUrl: null,
    commitSha: null,
    checkedAt: null,
    notes:
      'Serviços definidos pelo titular. Descrições delimitam possibilidades de trabalho, sem promessas de resultados ou prazos fixos.',
  },
];
