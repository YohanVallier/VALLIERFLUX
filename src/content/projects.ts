import type { Evidence, Locale, Project } from '../types/content';

interface ProjectBase {
  id: string;
  name: string;
  repositoryUrl: string;
  verificationStatus: Project['verificationStatus'];
  technologies: string[];
  evidence: Evidence[];
}

interface ProjectText {
  summary: string | null;
  problem: string | null;
  features: string[];
  technicalHighlight: string | null;
}

export const projectsContent: Record<Locale, { title: string; description: string }> = {
  pt: {
    title: 'Projetos em destaque',
    description:
      'Repositórios de Ciência de Dados, Automação, Observabilidade e Desenvolvimento Web desenvolvidos por Yohan Vallier. Todos os projetos são projetos de estudo e ainda estão em desenvolvimento.',
  },
  en: {
    title: 'Featured projects',
    description:
      'Data Science, Automation, Observability and Web Development repositories built by Yohan Vallier. All projects are study projects and are still in development.',
  },
};

export const projectVerificationLabels: Record<
  Locale,
  Record<Project['verificationStatus'], string>
> = {
  pt: {
    pending: 'Detalhes técnicos em verificação. As fontes ainda não foram consultadas.',
    partial: 'Verificação parcial. Alguns detalhes técnicos ainda aguardam confirmação.',
    verified: 'Detalhes técnicos revisados com base nas fontes registradas.',
    unavailable: 'Fonte inacessível na última consulta. Detalhes técnicos não confirmados.',
  },
  en: {
    pending: 'Technical details under verification. Sources have not been checked yet.',
    partial: 'Partial verification. Some technical details still await confirmation.',
    verified: 'Technical details reviewed against the recorded sources.',
    unavailable: 'Source unavailable at the last check. Technical details unconfirmed.',
  },
};

/**
 * Não atualizar automaticamente com a saída do script de consulta.
 * Cada afirmação exige revisão humana e referência a arquivo/commit.
 */
const projectBases: ProjectBase[] = [
  {
    id: 'vallier-flux',
    name: 'VALLIERFLUX',
    repositoryUrl: 'https://github.com/YohanVallier/VALLIERFLUX',
    verificationStatus: 'verified',
    technologies: [
      'React 19',
      'TypeScript',
      'Vite 7',
      'CSS Modules',
      'Lucide React',
      'Vitest',
      'Testing Library',
      'Playwright',
      'axe-core',
      'Lighthouse CI',
      'GitHub Actions',
    ],
    evidence: [
      {
        sourceType: 'repository',
        sourceUrl: 'https://github.com/YohanVallier/VALLIERFLUX',
        commitSha: null,
        checkedAt: '2026-11-23T10:43:00Z',
        notes:
          'Informações verificadas diretamente no código-fonte (package.json, src/, scripts/prerender.ts, tests/, netlify.toml e .github/workflows/).',
      },
    ],
  },
  {
    id: 'n8n-multi-agent-software-factory-data-science',
    name: 'n8n Multi-Agent Software Factory (Data Science)',
    repositoryUrl: 'https://github.com/YohanVallier/n8n-multi-agent-software-factory-data-science',
    verificationStatus: 'verified',
    technologies: ['n8n', 'JSON', 'Blueprint multiagente'],
    evidence: [
      {
        sourceType: 'repository',
        sourceUrl: 'https://github.com/YohanVallier/n8n-multi-agent-software-factory-data-science',
        commitSha: null,
        checkedAt: '2026-12-06T15:11:20Z',
        notes:
          'Informações verificadas a partir do README.md (versões em inglês e português) e da árvore de arquivos retornada pela API do GitHub.',
      },
    ],
  },
  {
    id: 'n8n-multi-agent-fullstack-factory',
    name: 'n8n Multi-Agent Fullstack Factory',
    repositoryUrl: 'https://github.com/YohanVallier/n8n-multi-agent-fullstack-factory',
    verificationStatus: 'verified',
    technologies: ['n8n', 'JSON', 'Docker', 'Blueprint multiagente'],
    evidence: [
      {
        sourceType: 'repository',
        sourceUrl: 'https://github.com/YohanVallier/n8n-multi-agent-fullstack-factory',
        commitSha: null,
        checkedAt: '2026-12-06T15:11:20Z',
        notes:
          'Informações verificadas a partir do README.md e da árvore de arquivos retornada pela API do GitHub.',
      },
    ],
  },
];

const projectText: Record<Locale, Record<string, ProjectText>> = {
  pt: {
    'vallier-flux': {
      summary:
        'Portfólio profissional estático com identidade visual própria (VALLIER.FLUX), desenvolvido em React 19, TypeScript estrito, Vite 7 e CSS Modules, com pré-renderização SSR em tempo de build, acessibilidade WCAG 2.2 AA e pipeline automatizado de qualidade e deploy.',
      problem:
        'Centraliza a apresentação de projetos, habilidades, serviços e trajetória profissional em uma aplicação rápida, acessível e facilmente personalizável via conteúdo tipado local, sem depender de backend próprio ou banco de dados.',
      features: [
        'Pré-renderização estática (SSR no build via ReactDOMServer) com hidratação no cliente e emissão condicional de metadados SEO, canonical, robots.txt e sitemap.xml',
        'Identidade visual escura (preto e roxo) baseada em design tokens CSS, layout responsivo a partir de 320 px e suporte a prefers-reduced-motion',
        'Navegação acessível com menu mobile usando atributo inert, gerenciamento de foco via teclado e indicador progressivo de seção ativa',
        'Formulário de contato validado com proteção honeypot, timeout de 15 s, integração opcional com Formspree e fallback seguro para canais diretos',
        'Suíte de qualidade com validação de conteúdo, ESLint sem avisos, TypeScript estrito, Vitest, testes E2E/a11y com Playwright + axe-core e deploy contínuo no GitHub Pages',
      ],
      technicalHighlight:
        'Conteúdo totalmente desacoplado e tipado em src/content/ com script de pré-renderização determinístico no build, cabeçalhos de segurança configurados (CSP, Referrer-Policy, frame-ancestors) e pipeline CI/CD completo no GitHub Actions.',
    },
    'n8n-multi-agent-software-factory-data-science': {
      summary:
        'Blueprint de estudo de um fluxo multiagente no n8n para projetos de Ciência de Dados, documentando em JSON e imagens as etapas de intake, planejamento, geração de tarefas, montagem, revisão de segurança, correção, documentação, validação e entrega em ZIP.',
      problem:
        'Serve como referência de arquitetura para dividir um fluxo grande em etapas, papéis e revisões antes de implementar automação real, sem publicar prompts, código de orquestração ou endpoints executáveis.',
      features: [
        'Topologia completa do estudo preservada em JSON, com blueprint principal e cópia redigida do workflow',
        'Etapas de intake, requisitos e planejamento, geração de tarefas, montagem, revisão de segurança, correção, documentação, validação e entrega em ZIP',
        'Laço de correção limitado, que interrompe o desenho após um número restrito de tentativas',
        'Capturas do canvas, diagrama de arquitetura e payloads/relatórios genéricos para estudo em assets/ e examples/',
        'Publicação intencionalmente não executável: prompts, personas, JavaScript de orquestração, fórmulas de custo e endpoints foram removidos',
      ],
      technicalHighlight:
        'Artefato de arquitetura versionado como JSON e diagramas, que separa desenho do fluxo, revisão e entrega sem expor credenciais ou automação executável; não é um template importável para produção.',
    },
    'n8n-multi-agent-fullstack-factory': {
      summary:
        'Blueprint de arquitetura de um fluxo multiagente no n8n para gerar aplicações fullstack com tela, API e banco, preservando em JSON a topologia de 66 nós e 59 ligações, da classificação da conversa à entrega de um ZIP com Docker.',
      problem:
        'Demonstra como decompor um fluxo grande em requisitos, arquitetura, desenvolvimento paralelo de frontend e backend, três revisões em sequência e correção por módulo, servindo como mapa de orquestração antes de uma implementação real.',
      features: [
        'Topologia de 66 nós e 59 ligações preservada em workflow/multi_agent_fullstack_factory_blueprint.json',
        'Classificação da conversa entre chat e pedido de sistema, seguida de requisitos, arquitetura, tela e banco em paralelo',
        'Desenvolvimento paralelo de frontend e backend, com revisões sequenciais de segurança, teste e código',
        'Correção separada por módulo com limite de até três voltas e entrega final em ZIP com Docker e link de download',
        'Canvas e diagrama de arquitetura em assets/ e relatórios genéricos em examples/',
      ],
      technicalHighlight:
        'Desenho de orquestração com paralelismo, revisão em cadeia e laço de correção limitado, documentado como JSON e diagramas; o JSON publicado não executa por design, pois prompts, schemas de saída, JavaScript, caminhos de webhook e credenciais foram removidos.',
    },
  },
  en: {
    'vallier-flux': {
      summary:
        'Static professional portfolio with its own visual identity (VALLIER.FLUX), built with React 19, strict TypeScript, Vite 7 and CSS Modules, with build-time SSR prerendering, WCAG 2.2 AA accessibility and an automated quality and deploy pipeline.',
      problem:
        'Centralizes the presentation of projects, skills, services and professional background in a fast, accessible and easily customizable application through typed local content, without relying on its own backend or database.',
      features: [
        'Static prerendering (build-time SSR via ReactDOMServer) with client hydration and conditional emission of SEO metadata, canonical, robots.txt and sitemap.xml',
        'Dark visual identity (black and purple) based on CSS design tokens, responsive layout from 320 px and prefers-reduced-motion support',
        'Accessible navigation with a mobile menu using the inert attribute, keyboard focus management and a progressive active-section indicator',
        'Validated contact form with honeypot protection, 15 s timeout, optional Formspree integration and safe fallback to direct channels',
        'Quality suite with content validation, zero-warning ESLint, strict TypeScript, Vitest, E2E/a11y tests with Playwright + axe-core and continuous deployment to GitHub Pages',
      ],
      technicalHighlight:
        'Fully decoupled and typed content in src/content/ with a deterministic build-time prerender script, security headers configured (CSP, Referrer-Policy, frame-ancestors) and a complete CI/CD pipeline on GitHub Actions.',
    },
    'n8n-multi-agent-software-factory-data-science': {
      summary:
        'Study blueprint of a multi-agent flow in n8n for Data Science projects, documenting in JSON and images the intake, planning, task generation, assembly, security review, correction, documentation, validation and ZIP delivery stages.',
      problem:
        'Serves as an architecture reference for splitting a large flow into stages, roles and reviews before implementing real automation, without publishing prompts, orchestration code or executable endpoints.',
      features: [
        'Complete topology of the study preserved in JSON, with the main blueprint and a redacted copy of the workflow',
        'Intake, requirements and planning, task generation, assembly, security review, correction, documentation, validation and ZIP delivery stages',
        'Bounded correction loop that stops the design after a restricted number of attempts',
        'Canvas captures, architecture diagram and generic payloads/reports for study in assets/ and examples/',
        'Intentionally non-executable publication: prompts, personas, orchestration JavaScript, cost formulas and endpoints were removed',
      ],
      technicalHighlight:
        'Architecture artifact versioned as JSON and diagrams that separates flow design, review and delivery without exposing credentials or executable automation; it is not an importable production template.',
    },
    'n8n-multi-agent-fullstack-factory': {
      summary:
        'Architecture blueprint of a multi-agent flow in n8n to generate full-stack applications with screen, API and database, preserving in JSON the topology of 66 nodes and 59 connections, from conversation classification to delivering a ZIP with Docker.',
      problem:
        'Demonstrates how to break a large flow into requirements, architecture, parallel frontend and backend development, three reviews in sequence and per-module correction, serving as an orchestration map before a real implementation.',
      features: [
        'Topology of 66 nodes and 59 connections preserved in workflow/multi_agent_fullstack_factory_blueprint.json',
        'Conversation classification between chat and system request, followed by requirements, architecture, screen and database in parallel',
        'Parallel frontend and backend development, with sequential security, testing and code reviews',
        'Separate correction per module with up to three rounds and final delivery in a ZIP with Docker and a download link',
        'Canvas and architecture diagram in assets/ and generic reports in examples/',
      ],
      technicalHighlight:
        'Orchestration design with parallelism, chained review and a bounded correction loop, documented as JSON and diagrams; the published JSON does not execute by design, since prompts, output schemas, JavaScript, webhook paths and credentials were removed.',
    },
  },
};

function buildProjects(locale: Locale): Project[] {
  return projectBases.map((base) => {
    const text = projectText[locale][base.id];
    if (!text) throw new Error(`Texto ausente para o projeto ${base.id} (${locale}).`);
    return { ...base, ...text };
  });
}

export const projectsByLocale: Record<Locale, Project[]> = {
  pt: buildProjects('pt'),
  en: buildProjects('en'),
};
