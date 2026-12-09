import type { Locale } from '../../types/content';

/**
 * Metadados dos estudos de caso. O conteúdo completo vive em arquivos MDX
 * (src/content/case-studies/*.mdx e src/content/case-studies/en/*.mdx) e é
 * carregado em tempo de build. Apenas projetos com estudo escrito devem ser
 * listados aqui.
 */
export interface CaseStudyScreenshot {
  /** Caminho relativo à raiz de `public/`, sem barra inicial. */
  src: string;
  alt: string;
  caption: string;
}

export interface CaseStudySummary {
  id: string;
  title: string;
  description: string;
  publishedAt: string;
  readingMinutes: number;
  topics: string[];
  /** Só inclua capturas reais e verificadas; sem imagens, a galeria não é renderizada. */
  screenshots?: CaseStudyScreenshot[];
}

export const caseStudies: Record<Locale, CaseStudySummary[]> = {
  pt: [
    {
      id: 'vallier-flux',
      title: 'VALLIER.FLUX: prerender próprio, tokens e portões de qualidade',
      description:
        'Por que este portfólio não usa framework de SSR, como o HTML é gerado no build e o que cada portão de qualidade realmente impede.',
      publishedAt: '2026-12-06',
      readingMinutes: 6,
      topics: ['React 19', 'Vite', 'Acessibilidade', 'CI/CD'],
      screenshots: [
        {
          src: 'screenshots/vallier-flux/hero-preview.jpg',
          alt: 'Captura da página inicial do portfólio VALLIER.FLUX no tema escuro.',
          caption: 'Página inicial com hero, identidade e terminal decorativo.',
        },
        {
          src: 'screenshots/vallier-flux/habilidades-preview.png',
          alt: 'Captura da seção de habilidades do portfólio, com cartões de categorias e ícones de tecnologias.',
          caption: 'Seção de habilidades com categorias e tecnologias.',
        },
      ],
    },
  ],
  en: [
    {
      id: 'vallier-flux',
      title: 'VALLIER.FLUX: custom prerender, tokens and quality gates',
      description:
        'Why this portfolio does not use an SSR framework, how the HTML is generated at build time and what each quality gate actually prevents.',
      publishedAt: '2026-12-06',
      readingMinutes: 6,
      topics: ['React 19', 'Vite', 'Accessibility', 'CI/CD'],
      screenshots: [
        {
          src: 'screenshots/vallier-flux/hero-preview.jpg',
          alt: 'Screenshot of the VALLIER.FLUX portfolio home page in the dark theme.',
          caption: 'Home page with hero, identity and decorative terminal.',
        },
        {
          src: 'screenshots/vallier-flux/habilidades-preview.png',
          alt: 'Screenshot of the portfolio skills section with category cards and technology icons.',
          caption: 'Skills section with categories and technologies.',
        },
      ],
    },
  ],
};

export const caseStudyIds = new Set(caseStudies.pt.map((study) => study.id));

export function findCaseStudy(id: string, locale: Locale = 'pt'): CaseStudySummary | null {
  return caseStudies[locale].find((study) => study.id === id) ?? null;
}
