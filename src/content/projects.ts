import type { Project } from '../types/content';

export const projectsContent = {
  title: 'Projetos em destaque',
  description:
    'Repositórios de Ciência de Dados, Automação, Observabilidade e Desenvolvimento Web desenvolvidos por Yohan Vallier. Todos os projetos são projetos de estudo e ainda estão em desenvolvimento.',
  studyNotice: 'Projeto de estudo em desenvolvimento.',
  repositoryActionLabel: 'Acessar GitHub',
  unknownFieldLabel: 'Não informado nas fontes revisadas.',
};

export const projectVerificationLabels: Record<Project['verificationStatus'], string> = {
  pending: 'Detalhes técnicos em verificação. As fontes ainda não foram consultadas.',
  partial: 'Verificação parcial. Alguns detalhes técnicos ainda aguardam confirmação.',
  verified: 'Detalhes técnicos revisados com base nas fontes registradas.',
  unavailable: 'Fonte inacessível na última consulta. Detalhes técnicos não confirmados.',
};

/**
 * Não atualizar automaticamente com a saída do script de consulta.
 * Cada afirmação exige revisão humana e referência a arquivo/commit.
 */
export const projects: Project[] = [
  {
    id: 'dataforge',
    name: 'DataForge',
    repositoryUrl: 'https://github.com/YohanVallier/DataForge',
    verificationStatus: 'verified',
    summary:
      'Framework modular em Python (DataScienceProfessionalPortfolio, v0.1.0) para construção de projetos de Ciência de Dados, reunindo blocos reutilizáveis para manipulação tabular, pipelines ETL, modelagem de machine learning, visualização de dados e CLI.',
    problem:
      'Elimina a repetição de código estrutural (boilerplate) e a fragmentação comum em notebooks monolíticos de Ciência de Dados, oferecendo uma base padronizada, testável e pronta para produção com separação de responsabilidades, configuração centralizada e logs estruturados.',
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
    features: [
      'Leitura, escrita e limpeza não destrutiva de dados em CSV e Parquet com normalização de colunas, remoção de duplicatas e 6 estratégias para valores ausentes',
      'Treinamento e avaliação de modelos de classificação e regressão (regressão linear/logística, árvore de decisão, random forest e gradient boosting) com validação cruzada k-fold',
      'Pipelines ETL encadeáveis (extract, transform, load) entre CSV, Parquet e bancos SQL via SQLAlchemy com suporte a etapas customizadas e métricas de execução',
      'Geração de gráficos estáticos (Matplotlib/Seaborn) e interativos (Plotly) para distribuições, matrizes de correlação, categorias agregadas e séries temporais',
      'Interface de linha de comando (data-science-portfolio info e etl) e configuração imutável via variáveis de ambiente sem credenciais hardcoded',
    ],
    technicalHighlight:
      'Arquitetura modular desacoplada (core, services, visualization, utils e config) em layout src/ (PEP 621), com tipagem estática, configuração imutável via dataclass(frozen=True), logging estruturado sem print e CI no GitHub Actions testando Python 3.10, 3.11 e 3.12.',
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
    summary:
      'Pipeline local de automação via CLI em Python que varre diretórios de entrada, normaliza colunas, datas e valores monetários de arquivos Excel (.xlsx) e CSV (.csv) de múltiplas filiais, trata valores ausentes e exporta um relatório Excel consolidado com múltiplas abas e log de auditoria.',
    problem:
      'Elimina cerca de 8 horas semanais gastas na consolidação manual de planilhas de vendas e estoque de diferentes filiais, resolvendo problemas de formatação inconsistente, nomes de colunas divergentes, valores ausentes e tipos de dados incorretos (datas como texto e moedas com símbolos).',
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
    features: [
      'Varredura automática de arquivos .xlsx e .csv com detecção de delimitador e fallback entre múltiplos encodings (UTF-8, UTF-8-SIG e Latin-1)',
      'Normalização de colunas para snake_case sem acentos e mapeamento de sinônimos entre filiais, além de conversão vetorizada de datas e valores monetários',
      'Tratamento configurável de valores ausentes com descarte de registros sem campos críticos e preenchimento padrão para colunas numéricas e textuais',
      'Consolidação vetorizada sem iterrows() e exportação de relatório Excel multi-abas (Consolidated, SalesByBranch e CriticalStock) com ajuste automático de colunas',
      'Execução tolerante a falhas por arquivo (CONTINUE_ON_ERROR) com auditoria completa em console e arquivo de log rotativo (logs/execution.log)',
    ],
    technicalHighlight:
      'Processamento 100% vetorizado em Pandas sem iterrows(), pipeline tolerante a falhas com logging rotativo (RotatingFileHandler) e configuração imutável via @dataclass(frozen=True) e .env, respaldado por tipagem estática estrita (mypy), linting (ruff) e testes automatizados (pytest) no GitHub Actions.',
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
    summary:
      'Plataforma autogerenciada de observabilidade e monitoramento de disponibilidade e desempenho de APIs e serviços HTTP, construída com FastAPI, SQLAlchemy e APScheduler, que realiza verificações periódicas assíncronas, identifica incidentes por falhas consecutivas, calcula indicadores operacionais e dispara alertas via Webhook com proteção contra SSRF.',
    problem:
      'Centraliza o monitoramento de APIs internas e externas sem depender de serviços comerciais externos, detectando indisponibilidade, códigos HTTP inesperados, aumento de latência e respostas fora do contrato antes que falhas silenciosas afetem os usuários finais.',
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
    summary:
      'Portfólio profissional estático com identidade visual própria (VALLIER.FLUX), desenvolvido em React 19, TypeScript estrito, Vite 7 e CSS Modules, com pré-renderização SSR em tempo de build, acessibilidade WCAG 2.2 AA e pipeline automatizado de qualidade e deploy.',
    problem:
      'Centraliza a apresentação de projetos, habilidades, serviços e trajetória profissional em uma aplicação rápida, acessível e facilmente personalizável via conteúdo tipado local, sem depender de backend próprio ou banco de dados.',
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
    features: [
      'Pré-renderização estática (SSR no build via ReactDOMServer) com hidratação no cliente e emissão condicional de metadados SEO, canonical, robots.txt e sitemap.xml',
      'Identidade visual escura (preto e roxo) baseada em design tokens CSS, layout responsivo a partir de 320 px e suporte a prefers-reduced-motion',
      'Navegação acessível com menu mobile usando atributo inert, gerenciamento de foco via teclado e indicador progressivo de seção ativa',
      'Formulário de contato validado com proteção honeypot, timeout de 15 s, integração opcional com Formspree e fallback seguro para canais diretos',
      'Suíte de qualidade com validação de conteúdo, ESLint sem avisos, TypeScript estrito, Vitest, testes E2E/a11y com Playwright + axe-core e deploy contínuo no GitHub Pages',
    ],
    technicalHighlight:
      'Conteúdo totalmente desacoplado e tipado em src/content/ com script de pré-renderização determinístico no build, cabeçalhos de segurança configurados (CSP, Referrer-Policy, frame-ancestors) e pipeline CI/CD completo no GitHub Actions.',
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
    summary:
      'Ferramenta local em Python para manter uma memória profissional declarada, persistindo perfil, competências, formação, certificações, idiomas e projetos vinculados em SQLite via SQLAlchemy, sem inventar experiências ou datas.',
    problem:
      'Evita que informações de perfil profissional sejam inferidas ou inventadas e impede a gravação de atributos sensíveis: campos omitidos permanecem como NULL, a taxonomia é semeada de forma idempotente e valores protegidos são recusados antes de chegarem ao banco.',
    technologies: [
      'Python 3.11+',
      'SQLAlchemy',
      'SQLite',
      'Pydantic',
      'pydantic-settings',
      'Pytest',
    ],
    features: [
      'Persistência de perfil, competências, formação, certificações, idiomas e projetos vinculados em SQLite, com campos opcionais mantidos como NULL quando omitidos',
      'Validação de entrada com Pydantic e bloqueio de atributos sensíveis (SensitiveDataError) antes da gravação no banco',
      'Taxonomia de áreas e competências com semeadura idempotente, sem duplicar registros entre execuções',
      'Configuração de busca para experiências formais, freelances ou ambas (FREELANCE, JOB ou BOTH) e registro de diretrizes aprendidas com fonte opcional',
      'Camada de repositórios sobre SQLAlchemy com sessão configurável por variáveis de ambiente e suíte de testes em Pytest',
    ],
    technicalHighlight:
      'Separação entre bootstrap, configuração, sessão, repositórios, schemas e validação de dados sensíveis, com tipagem por Pydantic, configuração via DATABASE_URL/LOG_LEVEL e persistência local em SQLite, sem serviço externo nem exposição pública do perfil.',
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
    repositoryUrl:
      'https://github.com/YohanVallier/n8n-multi-agent-software-factory-data-science',
    verificationStatus: 'verified',
    summary:
      'Blueprint de estudo de um fluxo multiagente no n8n para projetos de Ciência de Dados, documentando em JSON e imagens as etapas de intake, planejamento, geração de tarefas, montagem, revisão de segurança, correção, documentação, validação e entrega em ZIP.',
    problem:
      'Serve como referência de arquitetura para dividir um fluxo grande em etapas, papéis e revisões antes de implementar automação real, sem publicar prompts, código de orquestração ou endpoints executáveis.',
    technologies: ['n8n', 'JSON', 'Blueprint multiagente'],
    features: [
      'Topologia completa do estudo preservada em JSON, com blueprint principal e cópia redigida do workflow',
      'Etapas de intake, requisitos e planejamento, geração de tarefas, montagem, revisão de segurança, correção, documentação, validação e entrega em ZIP',
      'Laço de correção limitado, que interrompe o desenho após um número restrito de tentativas',
      'Capturas do canvas, diagrama de arquitetura e payloads/relatórios genéricos para estudo em assets/ e examples/',
      'Publicação intencionalmente não executável: prompts, personas, JavaScript de orquestração, fórmulas de custo e endpoints foram removidos',
    ],
    technicalHighlight:
      'Artefato de arquitetura versionado como JSON e diagramas, que separa desenho do fluxo, revisão e entrega sem expor credenciais ou automação executável; não é um template importável para produção.',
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
    summary:
      'Blueprint de arquitetura de um fluxo multiagente no n8n para gerar aplicações fullstack com tela, API e banco, preservando em JSON a topologia de 66 nós e 59 ligações, da classificação da conversa à entrega de um ZIP com Docker.',
    problem:
      'Demonstra como decompor um fluxo grande em requisitos, arquitetura, desenvolvimento paralelo de frontend e backend, três revisões em sequência e correção por módulo, servindo como mapa de orquestração antes de uma implementação real.',
    technologies: ['n8n', 'JSON', 'Docker', 'Blueprint multiagente'],
    features: [
      'Topologia de 66 nós e 59 ligações preservada em workflow/multi_agent_fullstack_factory_blueprint.json',
      'Classificação da conversa entre chat e pedido de sistema, seguida de requisitos, arquitetura, tela e banco em paralelo',
      'Desenvolvimento paralelo de frontend e backend, com revisões sequenciais de segurança, teste e código',
      'Correção separada por módulo com limite de até três voltas e entrega final em ZIP com Docker e link de download',
      'Canvas e diagrama de arquitetura em assets/ e relatórios genéricos em examples/',
    ],
    technicalHighlight:
      'Desenho de orquestração com paralelismo, revisão em cadeia e laço de correção limitado, documentado como JSON e diagramas; o JSON publicado não executa por design, pois prompts, schemas de saída, JavaScript, caminhos de webhook e credenciais foram removidos.',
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
