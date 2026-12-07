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
    id: 'dataforge',
    name: 'DataForge',
    repositoryUrl: 'https://github.com/YohanVallier/DataForge',
    verificationStatus: 'verified',
    technologies: [
      'Python 3.10+',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'XGBoost',
      'SQLAlchemy',
      'PyArrow (Parquet)',
      'OpenPyXL',
      'Matplotlib',
      'Seaborn',
      'Plotly',
      'Streamlit',
      'Requests',
      'BeautifulSoup4',
      'Pytest',
      'GitHub Actions',
    ],
    evidence: [
      {
        sourceType: 'repository',
        sourceUrl: 'https://github.com/YohanVallier/DataForge',
        commitSha: null,
        checkedAt: '2026-11-21T09:46:00Z',
        notes:
          'Informações verificadas diretamente a partir do código-fonte, pyproject.toml, README.md, config/settings.py e workflows CI do repositório.',
      },
    ],
  },
  {
    id: 'automated-data-pipeline',
    name: 'AutomatedDataPipeline',
    repositoryUrl: 'https://github.com/YohanVallier/AutomatedDataPipeline',
    verificationStatus: 'verified',
    technologies: [
      'Python 3.10+',
      'Pandas',
      'OpenPyXL',
      'python-dotenv',
      'Pytest',
      'Ruff',
      'Mypy',
      'GitHub Actions',
    ],
    evidence: [
      {
        sourceType: 'repository',
        sourceUrl: 'https://github.com/YohanVallier/AutomatedDataPipeline',
        commitSha: null,
        checkedAt: '2026-11-21T09:50:00Z',
        notes:
          'Informações verificadas diretamente a partir do código-fonte, pyproject.toml, README.md, config/settings.py e workflows CI do repositório.',
      },
    ],
  },
  {
    id: 'beacon-ops',
    name: 'BeaconOps',
    repositoryUrl: 'https://github.com/YohanVallier/BeaconOps',
    verificationStatus: 'verified',
    technologies: [
      'Python 3.11+',
      'FastAPI',
      'Uvicorn',
      'Pydantic',
      'HTTPX',
      'SQLAlchemy',
      'APScheduler',
      'Pytest',
      'Ruff',
      'MyPy',
      'Docker',
      'GitHub Actions',
    ],
    evidence: [
      {
        sourceType: 'repository',
        sourceUrl: 'https://github.com/YohanVallier/BeaconOps',
        commitSha: null,
        checkedAt: '2026-11-21T09:52:00Z',
        notes:
          'Informações verificadas diretamente a partir do código-fonte (src/beaconops), pyproject.toml, Dockerfile, docker-compose.yml, README.md e workflows CI do repositório.',
      },
    ],
  },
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
    id: 'freelance-hunter',
    name: 'freelance_hunter',
    repositoryUrl: 'https://github.com/YohanVallier/freelance_hunter',
    verificationStatus: 'verified',
    technologies: [
      'Python 3.11+',
      'SQLAlchemy',
      'SQLite',
      'Pydantic',
      'pydantic-settings',
      'Pytest',
    ],
    evidence: [
      {
        sourceType: 'repository',
        sourceUrl: 'https://github.com/YohanVallier/freelance_hunter',
        commitSha: null,
        checkedAt: '2026-12-06T15:11:20Z',
        notes:
          'Informações verificadas a partir do README.md, da árvore de arquivos e das estatísticas de linguagens retornadas pela API do GitHub.',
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
    dataforge: {
      summary:
        'Framework modular em Python (DataScienceProfessionalPortfolio, v0.1.0) para construção de projetos de Ciência de Dados, reunindo blocos reutilizáveis para manipulação tabular, pipelines ETL, modelagem de machine learning, visualização de dados e CLI.',
      problem:
        'Elimina a repetição de código estrutural (boilerplate) e a fragmentação comum em notebooks monolíticos de Ciência de Dados, oferecendo uma base padronizada, testável e pronta para produção com separação de responsabilidades, configuração centralizada e logs estruturados.',
      features: [
        'Leitura, escrita e limpeza não destrutiva de dados em CSV e Parquet com normalização de colunas, remoção de duplicatas e 6 estratégias para valores ausentes',
        'Treinamento e avaliação de modelos de classificação e regressão (regressão linear/logística, árvore de decisão, random forest e gradient boosting) com validação cruzada k-fold',
        'Pipelines ETL encadeáveis (extract, transform, load) entre CSV, Parquet e bancos SQL via SQLAlchemy com suporte a etapas customizadas e métricas de execução',
        'Geração de gráficos estáticos (Matplotlib/Seaborn) e interativos (Plotly) para distribuições, matrizes de correlação, categorias agregadas e séries temporais',
        'Interface de linha de comando (data-science-portfolio info e etl) e configuração imutável via variáveis de ambiente sem credenciais hardcoded',
      ],
      technicalHighlight:
        'Arquitetura modular desacoplada (core, services, visualization, utils e config) em layout src/ (PEP 621), com tipagem estática, configuração imutável via dataclass(frozen=True), logging estruturado sem print e CI no GitHub Actions testando Python 3.10, 3.11 e 3.12.',
    },
    'automated-data-pipeline': {
      summary:
        'Pipeline local de automação via CLI em Python que varre diretórios de entrada, normaliza colunas, datas e valores monetários de arquivos Excel (.xlsx) e CSV (.csv) de múltiplas filiais, trata valores ausentes e exporta um relatório Excel consolidado com múltiplas abas e log de auditoria.',
      problem:
        'Elimina cerca de 8 horas semanais gastas na consolidação manual de planilhas de vendas e estoque de diferentes filiais, resolvendo problemas de formatação inconsistente, nomes de colunas divergentes, valores ausentes e tipos de dados incorretos (datas como texto e moedas com símbolos).',
      features: [
        'Varredura automática de arquivos .xlsx e .csv com detecção de delimitador e fallback entre múltiplos encodings (UTF-8, UTF-8-SIG e Latin-1)',
        'Normalização de colunas para snake_case sem acentos e mapeamento de sinônimos entre filiais, além de conversão vetorizada de datas e valores monetários',
        'Tratamento configurável de valores ausentes com descarte de registros sem campos críticos e preenchimento padrão para colunas numéricas e textuais',
        'Consolidação vetorizada sem iterrows() e exportação de relatório Excel multi-abas (Consolidated, SalesByBranch e CriticalStock) com ajuste automático de colunas',
        'Execução tolerante a falhas por arquivo (CONTINUE_ON_ERROR) com auditoria completa em console e arquivo de log rotativo (logs/execution.log)',
      ],
      technicalHighlight:
        'Processamento 100% vetorizado em Pandas sem iterrows(), pipeline tolerante a falhas com logging rotativo (RotatingFileHandler) e configuração imutável via @dataclass(frozen=True) e .env, respaldado por tipagem estática estrita (mypy), linting (ruff) e testes automatizados (pytest) no GitHub Actions.',
    },
    'beacon-ops': {
      summary:
        'Plataforma autogerenciada de observabilidade e monitoramento de disponibilidade e desempenho de APIs e serviços HTTP, construída com FastAPI, SQLAlchemy e APScheduler, que realiza verificações periódicas assíncronas, identifica incidentes por falhas consecutivas, calcula indicadores operacionais e dispara alertas via Webhook com proteção contra SSRF.',
      problem:
        'Centraliza o monitoramento de APIs internas e externas sem depender de serviços comerciais externos, detectando indisponibilidade, códigos HTTP inesperados, aumento de latência e respostas fora do contrato antes que falhas silenciosas afetem os usuários finais.',
      features: [
        'API REST completa para gerenciamento de monitores (CRUD) com validação de status HTTP, limiar de latência, conteúdo esperado no corpo da resposta e execução manual de verificações',
        'Agendamento periódico desacoplado via APScheduler com controle de concorrência assíncrona por semáforo e isolamento de falhas entre monitores',
        'Máquina de estados para ciclo de vida de incidentes com abertura e fechamento automáticos baseados em limiares configuráveis de falhas e recuperações consecutivas',
        'Notificações assíncronas via HTTP Webhook com janela de deduplicação por hash SHA-256, registro de falhas de entrega e proteção contra vazamento de credenciais',
        'Histórico paginado de verificações e cálculo de métricas operacionais (uptime, downtime, latência média/máxima e incidentes ativos) a partir de dados persistidos',
        'Proteção contra SSRF com resolução DNS e bloqueio de IPs privados/loopback, revalidação de redirecionamentos, restrição de portas e autenticação administrativa via X-API-Key',
      ],
      technicalHighlight:
        'Arquitetura modular desacoplada da camada HTTP com mitigação contra SSRF em profundidade (validação de IPs resolvidos via DNS e revalidação de redirecionamentos), controle de concorrência assíncrona no APScheduler, máquina de estados persistida para incidentes e imagem Docker multi-stage sem privilégios de root, validada por MyPy estrito, Ruff e Pytest no GitHub Actions.',
    },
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
    'freelance-hunter': {
      summary:
        'Ferramenta local em Python para manter uma memória profissional declarada, persistindo perfil, competências, formação, certificações, idiomas e projetos vinculados em SQLite via SQLAlchemy, sem inventar experiências ou datas.',
      problem:
        'Evita que informações de perfil profissional sejam inferidas ou inventadas e impede a gravação de atributos sensíveis: campos omitidos permanecem como NULL, a taxonomia é semeada de forma idempotente e valores protegidos são recusados antes de chegarem ao banco.',
      features: [
        'Persistência de perfil, competências, formação, certificações, idiomas e projetos vinculados em SQLite, com campos opcionais mantidos como NULL quando omitidos',
        'Validação de entrada com Pydantic e bloqueio de atributos sensíveis (SensitiveDataError) antes da gravação no banco',
        'Taxonomia de áreas e competências com semeadura idempotente, sem duplicar registros entre execuções',
        'Configuração de busca para experiências formais, freelances ou ambas (FREELANCE, JOB ou BOTH) e registro de diretrizes aprendidas com fonte opcional',
        'Camada de repositórios sobre SQLAlchemy com sessão configurável por variáveis de ambiente e suíte de testes em Pytest',
      ],
      technicalHighlight:
        'Separação entre bootstrap, configuração, sessão, repositórios, schemas e validação de dados sensíveis, com tipagem por Pydantic, configuração via DATABASE_URL/LOG_LEVEL e persistência local em SQLite, sem serviço externo nem exposição pública do perfil.',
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
    dataforge: {
      summary:
        'Modular Python framework (DataScienceProfessionalPortfolio, v0.1.0) for building Data Science projects, bringing together reusable blocks for tabular manipulation, ETL pipelines, machine learning modeling, data visualization and a CLI.',
      problem:
        'Eliminates boilerplate repetition and the fragmentation common in monolithic Data Science notebooks, offering a standardized, testable, production-ready base with separation of concerns, centralized configuration and structured logs.',
      features: [
        'Non-destructive reading, writing and cleaning of CSV and Parquet data with column normalization, duplicate removal and 6 strategies for missing values',
        'Training and evaluation of classification and regression models (linear/logistic regression, decision tree, random forest and gradient boosting) with k-fold cross-validation',
        'Chainable ETL pipelines (extract, transform, load) between CSV, Parquet and SQL databases via SQLAlchemy with support for custom steps and execution metrics',
        'Static (Matplotlib/Seaborn) and interactive (Plotly) chart generation for distributions, correlation matrices, aggregated categories and time series',
        'Command-line interface (data-science-portfolio info and etl) and immutable configuration via environment variables without hardcoded credentials',
      ],
      technicalHighlight:
        'Decoupled modular architecture (core, services, visualization, utils and config) in a src/ layout (PEP 621), with static typing, immutable configuration via dataclass(frozen=True), structured logging without print and CI on GitHub Actions testing Python 3.10, 3.11 and 3.12.',
    },
    'automated-data-pipeline': {
      summary:
        'Local CLI automation pipeline in Python that scans input directories, normalizes columns, dates and monetary values from Excel (.xlsx) and CSV (.csv) files from multiple branches, handles missing values and exports a consolidated Excel report with multiple sheets and an audit log.',
      problem:
        'Eliminates about 8 hours per week spent on manual consolidation of sales and stock spreadsheets from different branches, solving inconsistent formatting, divergent column names, missing values and incorrect data types (dates as text and currencies with symbols).',
      features: [
        'Automatic scanning of .xlsx and .csv files with delimiter detection and fallback across multiple encodings (UTF-8, UTF-8-SIG and Latin-1)',
        'Column normalization to snake_case without accents and synonym mapping across branches, plus vectorized conversion of dates and monetary values',
        'Configurable handling of missing values with removal of records missing critical fields and default filling for numeric and text columns',
        'Vectorized consolidation without iterrows() and export of a multi-sheet Excel report (Consolidated, SalesByBranch and CriticalStock) with automatic column sizing',
        'Fault-tolerant execution per file (CONTINUE_ON_ERROR) with full auditing in the console and a rotating log file (logs/execution.log)',
      ],
      technicalHighlight:
        'Fully vectorized Pandas processing without iterrows(), a fault-tolerant pipeline with rotating logging (RotatingFileHandler) and immutable configuration via @dataclass(frozen=True) and .env, backed by strict static typing (mypy), linting (ruff) and automated tests (pytest) on GitHub Actions.',
    },
    'beacon-ops': {
      summary:
        'Self-managed observability platform for monitoring the availability and performance of APIs and HTTP services, built with FastAPI, SQLAlchemy and APScheduler, performing periodic asynchronous checks, identifying incidents through consecutive failures, calculating operational indicators and firing webhook alerts with SSRF protection.',
      problem:
        'Centralizes monitoring of internal and external APIs without relying on external commercial services, detecting unavailability, unexpected HTTP codes, increased latency and responses outside the contract before silent failures affect end users.',
      features: [
        'Complete REST API for monitor management (CRUD) with validation of HTTP status, latency threshold, expected response body content and manual check execution',
        'Periodic scheduling decoupled via APScheduler with asynchronous concurrency control through a semaphore and failure isolation between monitors',
        'State machine for the incident lifecycle with automatic opening and closing based on configurable consecutive failure and recovery thresholds',
        'Asynchronous webhook notifications with a SHA-256 hash deduplication window, delivery failure recording and protection against credential leakage',
        'Paginated check history and calculation of operational metrics (uptime, downtime, average/max latency and active incidents) from persisted data',
        'SSRF protection with DNS resolution and blocking of private/loopback IPs, redirect revalidation, port restriction and administrative authentication via X-API-Key',
      ],
      technicalHighlight:
        'Modular architecture decoupled from the HTTP layer with in-depth SSRF mitigation (validation of DNS-resolved IPs and redirect revalidation), asynchronous concurrency control in APScheduler, a persisted state machine for incidents and a multi-stage Docker image without root privileges, validated by strict MyPy, Ruff and Pytest on GitHub Actions.',
    },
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
    'freelance-hunter': {
      summary:
        'Local Python tool to maintain a declared professional memory, persisting profile, skills, education, certifications, languages and linked projects in SQLite via SQLAlchemy, without inventing experiences or dates.',
      problem:
        'Prevents professional profile information from being inferred or invented and blocks the writing of sensitive attributes: omitted fields remain NULL, the taxonomy is seeded idempotently and protected values are refused before reaching the database.',
      features: [
        'Persistence of profile, skills, education, certifications, languages and linked projects in SQLite, with optional fields kept as NULL when omitted',
        'Input validation with Pydantic and blocking of sensitive attributes (SensitiveDataError) before writing to the database',
        'Taxonomy of areas and skills with idempotent seeding, without duplicating records between runs',
        'Search configuration for formal experiences, freelance work or both (FREELANCE, JOB or BOTH) and recording of learned guidelines with an optional source',
        'Repository layer over SQLAlchemy with a session configurable via environment variables and a test suite in Pytest',
      ],
      technicalHighlight:
        'Separation between bootstrap, configuration, session, repositories, schemas and sensitive data validation, with Pydantic typing, configuration via DATABASE_URL/LOG_LEVEL and local persistence in SQLite, with no external service or public exposure of the profile.',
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
