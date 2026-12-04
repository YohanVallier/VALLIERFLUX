import type { Evidence } from '../types/content';

/** Identificadores correspondem a ícones nomeados do Lucide, não a marcas. */
interface ServiceContent {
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

export const servicesContent = {
  title: 'Soluções que podemos desenvolver',
  description:
    'O que eu estou aprendendo a desenvolver nos meus próprios projetos, em estudo. Nenhum destes itens é um serviço vendido, não há preço publicado e não há prazo combinado: são possibilidades de prática, não ofertas comerciais.',
};

export const services: ServiceContent[] = [
  {
    id: 'data-analysis',
    title: 'Análise e tratamento de dados',
    description:
      'Frente principal do estudo: organização, limpeza e consolidação de planilhas e arquivos de apoio a indicadores.',
    iconId: 'chart-no-axes-combined',
  },
  {
    id: 'python-automation',
    title: 'Automação de processos com Python',
    description:
      'Frente principal do estudo: scripts para tarefas repetitivas e manipulação de arquivos e planilhas.',
    iconId: 'file-code',
  },
  {
    id: 'n8n-workflows',
    title: 'Automação de workflows com n8n',
    description:
      'Exploração em estudo: desenho de fluxos no n8n para conectar ferramentas, integrar APIs e webhooks. Os modelos publicados ainda não executam.',
    iconId: 'workflow',
  },
  {
    id: 'web-scraping',
    title: 'Web Scraping',
    description:
      'Área em estudo: coleta e organização de informações públicas, respeitando permissões, termos e limites das fontes.',
    iconId: 'scan-search',
  },
  {
    id: 'api-integration',
    title: 'Integração de APIs',
    description:
      'Área em estudo: conexão entre aplicações e serviços para troca de dados conforme seus contratos e permissões.',
    iconId: 'plug',
  },
  {
    id: 'web-applications',
    title: 'Desenvolvimento de aplicações web',
    description: 'Prática em andamento: construção de funcionalidades web a partir deste próprio site.',
    iconId: 'app-window',
  },
  {
    id: 'landing-pages',
    title: 'Criação de Landing Pages',
    description: 'Área em estudo: páginas responsivas para apresentar um projeto com clareza.',
    iconId: 'panels-top-left',
  },
  {
    id: 'wordpress',
    title: 'Desenvolvimento e ajustes WordPress',
    description:
      'Área em estudo: ajustes e manutenção de páginas em sites WordPress conforme a estrutura existente.',
    iconId: 'wrench',
  },
  {
    id: 'react-interfaces',
    title: 'Desenvolvimento de interfaces React',
    description:
      'Prática em andamento: interfaces com componentes reutilizáveis, atenção à responsividade e integração com APIs.',
    iconId: 'component',
  },
  {
    id: 'software-qa',
    title: 'Testes e QA',
    description:
      'Área em estudo: verificação de funcionalidades, identificação de problemas e registro de cenários de teste.',
    iconId: 'list-checks',
  },
  {
    id: 'desenvolvimento-mobile',
    iconId: 'app-window',
    title: 'Desenvolvimento mobile',
    description:
      'Interesse de estudo, ainda sem projeto publicado: aplicações mobile com foco em usabilidade e integração com APIs.',
  },
];

export const servicesEvidence: Evidence[] = [
  {
    sourceType: 'user_context',
    sourceUrl: null,
    commitSha: null,
    checkedAt: null,
    notes:
      'Itens descritos como áreas de estudo do titular, não como oferta comercial. Sem preço, prazo ou promessa de resultado. Apenas as duas frentes principais (planilha e automação com Python) contam como prática comprovada em repositório.',
  },
];
