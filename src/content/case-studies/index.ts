/**
 * Metadados dos estudos de caso. O conteúdo completo vive em arquivos MDX
 * (src/content/case-studies/*.mdx) e é carregado em tempo de build.
 * Apenas projetos com estudo escrito devem ser listados aqui.
 */
export interface CaseStudySummary {
  id: string;
  title: string;
  description: string;
  publishedAt: string;
  readingMinutes: number;
  topics: string[];
}

export const caseStudies: CaseStudySummary[] = [
  {
    id: 'dataforge',
    title: 'DataForge: uma base modular para projetos de Ciência de Dados',
    description:
      'Como organizar leitura, ETL, modelagem e visualização em pacotes testáveis, em vez de um notebook monolítico — e as decisões que sustentam essa separação.',
    publishedAt: '2026-12-06',
    readingMinutes: 8,
    topics: ['Python', 'Arquitetura', 'Pandas', 'Scikit-learn'],
  },
  {
    id: 'automated-data-pipeline',
    title: 'Consolidando planilhas de filiais com Pandas vetorizado',
    description:
      'Normalização de colunas divergentes, datas como texto e moedas com símbolo em um pipeline tolerante a falhas, com log de auditoria e relatório multi-abas.',
    publishedAt: '2026-12-06',
    readingMinutes: 7,
    topics: ['Python', 'Pandas', 'OpenPyXL', 'ETL'],
  },
  {
    id: 'beacon-ops',
    title: 'BeaconOps: observabilidade autogerenciada com defesa contra SSRF',
    description:
      'Máquina de estados de incidentes, agendamento assíncrono com semáforo e uma mitigação de SSRF em profundidade para monitorar URLs fornecidas pelo usuário.',
    publishedAt: '2026-12-06',
    readingMinutes: 9,
    topics: ['FastAPI', 'SQLAlchemy', 'APScheduler', 'Segurança'],
  },
  {
    id: 'vallier-flux',
    title: 'VALLIER.FLUX: prerender próprio, tokens e portões de qualidade',
    description:
      'Por que este portfólio não usa framework de SSR, como o HTML é gerado no build e o que cada portão de qualidade realmente impede.',
    publishedAt: '2026-12-06',
    readingMinutes: 6,
    topics: ['React 19', 'Vite', 'Acessibilidade', 'CI/CD'],
  },
];

export const caseStudyIds = new Set(caseStudies.map((study) => study.id));

export function findCaseStudy(id: string): CaseStudySummary | null {
  return caseStudies.find((study) => study.id === id) ?? null;
}
