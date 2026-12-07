import type { Evidence, Locale, TimelineEntry } from '../types/content';

export const profileEvidence: Evidence[] = [
  {
    sourceType: 'user_context',
    sourceUrl: null,
    commitSha: null,
    checkedAt: null,
    notes:
      'Informações declaradas pelo titular: experiência como Jovem Aprendiz na Farmoquímica (2022–2024) na área de Produtividade com Excel, Python, Pandas e OpenPyXL, e graduação em andamento em Ciência de Dados na UNINTER.',
  },
];

export const profileCopy: Record<Locale, { title: string; paragraphs: string[] }> = {
  pt: {
    title: 'Sobre Mim',
    paragraphs: [
      'Sou estudante de Ciência de Dados e desenvolvedor interessado em tecnologia, inovação e desenvolvimento de soluções digitais. Tenho experiência prática com Python, análise e tratamento de dados, automação de processos e integração de ferramentas, buscando transformar tarefas complexas e repetitivas em soluções mais eficientes.',
      'Também atuo na área de desenvolvimento Full Stack, trabalhando com tecnologias como JavaScript, HTML, CSS, React e PHP, além de explorar o desenvolvimento mobile, criação de Landing Pages e personalização e manutenção de sites WordPress.',
      'Tenho interesse também em infraestrutura básica, configuração de ambientes, controle de versão e QA (Quality Assurance), incluindo testes, identificação de falhas e validação de funcionalidades.',
      'Gosto de aprender novas tecnologias, desenvolver projetos práticos e explorar diferentes abordagens para resolver problemas. Busco constantemente aprimorar minhas habilidades técnicas, aplicando boas práticas de programação, organização de código e documentação.',
      'Meu objetivo é desenvolver soluções completas, unindo desenvolvimento de software, ciência de dados e automação para atender às necessidades de empresas e profissionais.',
    ],
  },
  en: {
    title: 'About Me',
    paragraphs: [
      'I am a Data Science student and developer interested in technology, innovation and building digital solutions. I have hands-on experience with Python, data analysis and cleaning, process automation and tool integration, always looking to turn complex, repetitive tasks into more efficient solutions.',
      'I also work in Full Stack development with technologies such as JavaScript, HTML, CSS, React and PHP, while exploring mobile development, landing page creation and the customization and maintenance of WordPress sites.',
      'I am also interested in basic infrastructure, environment setup, version control and QA (Quality Assurance), including testing, issue identification and feature validation.',
      'I enjoy learning new technologies, building practical projects and exploring different approaches to solving problems. I constantly seek to improve my technical skills by applying good programming practices, code organization and documentation.',
      'My goal is to build complete solutions, combining software development, data science and automation to meet the needs of companies and professionals.',
    ],
  },
};

export const timeline: Record<Locale, TimelineEntry[]> = {
  pt: [
    {
      id: 'farmoquimica',
      kind: 'work',
      title: 'Jovem Aprendiz — Área Administrativa e de Produtividade',
      organization: 'Farmoquímica',
      dateLabel: '2022 – 2024',
      description: [
        'Atuei na Farmoquímica como Jovem Aprendiz, entre 2022 e 2024, na área de Produtividade, prestando suporte a atividades administrativas e operacionais. Durante esse período, trabalhei com organização, atualização, padronização e consolidação de planilhas no Excel, envolvendo informações de pagamentos, processos demissionais, transferências de setor, movimentações internas e controle de estoque e quantidades de medicamentos.',
        'Também tive contato com automação e análise de dados, utilizando Python, Pandas e OpenPyXL para desenvolver scripts que facilitavam a limpeza, o cruzamento e o processamento de informações, reduzindo tarefas manuais e contribuindo para a organização dos dados e dos indicadores internos.',
        'Essa experiência me permitiu desenvolver habilidades em análise de dados, automação de processos, Excel, Python e resolução de problemas, além de proporcionar uma visão prática de como a tecnologia pode otimizar rotinas administrativas e melhorar a eficiência operacional de uma empresa.',
      ].join('\n\n'),
      evidence: profileEvidence,
    },
    {
      id: 'data-science-education',
      kind: 'education',
      title: 'Formação em Ciência de Dados',
      organization: 'UNINTER',
      dateLabel: 'Em andamento',
      description: [
        'Atualmente, estou cursando Ciência de Dados na UNINTER, desenvolvendo conhecimentos voltados à análise, processamento e interpretação de dados, estatística e utilização de tecnologias para transformar informações em insights relevantes.',
        'A formação está alinhada ao meu interesse por programação, análise de dados, automação e desenvolvimento de soluções tecnológicas. Busco ampliar minha capacidade de trabalhar com grandes volumes de informações, identificar padrões, construir análises e utilizar dados como suporte à tomada de decisões.',
      ].join('\n\n'),
      evidence: profileEvidence,
    },
  ],
  en: [
    {
      id: 'farmoquimica',
      kind: 'work',
      title: 'Young Apprentice — Administrative and Productivity Area',
      organization: 'Farmoquímica',
      dateLabel: '2022 – 2024',
      description: [
        'I worked at Farmoquímica as a Young Apprentice from 2022 to 2024 in the Productivity area, supporting administrative and operational activities. During this period I worked on organizing, updating, standardizing and consolidating Excel spreadsheets, covering payment information, termination processes, department transfers, internal movements and stock and medication quantity control.',
        'I also worked with automation and data analysis, using Python, Pandas and OpenPyXL to build scripts that made cleaning, cross-referencing and processing information easier, reducing manual tasks and helping to organize internal data and indicators.',
        'This experience allowed me to develop skills in data analysis, process automation, Excel, Python and problem solving, and gave me a practical view of how technology can optimize administrative routines and improve a company’s operational efficiency.',
      ].join('\n\n'),
      evidence: profileEvidence,
    },
    {
      id: 'data-science-education',
      kind: 'education',
      title: 'Data Science Degree',
      organization: 'UNINTER',
      dateLabel: 'In progress',
      description: [
        'I am currently studying Data Science at UNINTER, developing knowledge in data analysis, processing and interpretation, statistics and the use of technologies to turn information into relevant insights.',
        'The degree aligns with my interest in programming, data analysis, automation and building technology solutions. I seek to expand my ability to work with large volumes of information, identify patterns, build analyses and use data to support decision-making.',
      ].join('\n\n'),
      evidence: profileEvidence,
    },
  ],
};

export const experienceContent: Record<Locale, { title: string; description: string }> = {
  pt: {
    title: 'Experiência e formação',
    description:
      'Vivências profissionais e formação acadêmica em andamento, unindo prática administrativa, automação e Ciência de Dados.',
  },
  en: {
    title: 'Experience and education',
    description:
      'Professional experience and ongoing academic education, combining administrative practice, automation and Data Science.',
  },
};
