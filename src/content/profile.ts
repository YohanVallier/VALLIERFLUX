import type { Evidence, TimelineEntry } from '../types/content';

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

export const profile = {
  title: 'Sobre Mim',
  paragraphs: [
    'Sou estudante de Ciência de Dados na UNINTER e desenvolvedor full stack iniciante, aprendendo na prática com o Cursor como recurso de estudo. Este site é onde eu registro o que estou construindo — não uma vitrine de serviços entregues.',
    'No full stack, estudo o caminho completo: front-end com HTML, CSS, JavaScript, TypeScript e React (este site é a minha prática) e back-end com Python, FastAPI e PHP, incluindo APIs e banco de dados. Ainda são projetos em desenvolvimento, não especialidade.',
    'O foco do meu estudo está em duas frentes: organizar e tratar dados, principalmente planilhas, e automatizar essa rotina com Python. O que pratico aqui nasce de problemas pequenos e concretos, como juntar planilhas de filiais em um relatório único.',
    'Desenvolvimento web, React, n8n, monitoramento, WordPress e terminal aparecem como prática ao redor dessas duas frentes. Eu não me apresento nessas áreas ao mesmo tempo, e não faço promessa de prazo ou resultado.',
    'Ainda não tenho cliente, contrato ou projeto entregue. Nenhum texto deste site inventa experiência, empresa, métrica ou nível de domínio: o que está aqui é o que existe no código dos meus repositórios, em desenvolvimento.',
    'Meu objetivo, por enquanto, é aprender o suficiente para explicar e alterar esses projetos sem depender inteiramente do editor. O que eu puder oferecer vem depois disso, e só quando estiver comprovado.',
  ],
  evidence: profileEvidence,
};

export const timeline: TimelineEntry[] = [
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
];

export const experienceContent = {
  title: 'Experiência e formação',
  description:
    'Vivências profissionais e formação acadêmica em andamento, unindo prática administrativa, automação e Ciência de Dados.',
};
