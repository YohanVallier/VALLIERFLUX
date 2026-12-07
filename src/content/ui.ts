import type { Locale } from '../types/content';

export interface UiCopy {
  skipLink: string;
  header: {
    navigationLabel: string;
    brandHomeLabel: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    portuguese: string;
    english: string;
    themeLight: string;
    themeDark: string;
  };
  hero: {
    socialsLead: string;
    terminal: {
      toolbar: string;
      comment: string;
      values: [string, string, string];
      pipeline: [string, string, string];
      badge: string;
    };
  };
  about: {
    eyebrow: string;
    statementFirst: string;
    statementSecond: string;
  };
  skills: {
    eyebrow: string;
  };
  projects: {
    eyebrow: string;
    studyNotice: string;
    verifiedSources: string;
    pendingSources: string;
    problem: string;
    technologies: string;
    features: string;
    highlight: string;
    pendingDetails: string;
    readCaseStudy: string;
    readCaseStudyAria: (project: string) => string;
    repository: string;
    unknownField: string;
  };
  services: {
    eyebrow: string;
    cta: string;
    ctaButton: string;
  };
  experience: {
    eyebrow: string;
    note: string;
    work: string;
    education: string;
  };
  contact: {
    eyebrow: string;
    channelsAria: string;
    channelsTitle: string;
    channelsLead: string;
  };
  form: {
    unconfigured: string;
    company: string;
    name: string;
    email: string;
    message: string;
    privacyBefore: string;
    privacyFile: string;
    privacyAfter: string;
    submit: string;
    submitting: string;
  };
  caseStudy: {
    back: string;
    eyebrow: string;
    unavailableTitle: string;
    unavailableBody: string;
    publishedOn: string;
    readingTime: (minutes: number) => string;
    repositoryAria: (project: string) => string;
    viewRepository: string;
    discuss: string;
    allProjects: string;
  };
  gallery: {
    title: string;
    counter: (index: number, total: number) => string;
    open: (caption: string) => string;
    close: string;
    previous: string;
    next: string;
    hint: string;
  };
}

export const uiCopy: Record<Locale, UiCopy> = {
  pt: {
    skipLink: 'Pular para o conteúdo',
    header: {
      navigationLabel: 'Navegação principal',
      brandHomeLabel: 'Início',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      language: 'Idioma',
      portuguese: 'Português',
      english: 'English',
      themeLight: 'Ativar tema claro',
      themeDark: 'Ativar tema escuro',
    },
    hero: {
      socialsLead: 'Conecte-se com Yohan',
      terminal: {
        toolbar: 'vallier.flux / workspace',
        comment: '// Uma ideia. Muitas conexões.',
        values: ['construir', 'compreender', 'conectar'],
        pipeline: ['IDEIA', 'CÓDIGO', 'SOLUÇÃO'],
        badge: 'interfaces / dados / conexões',
      },
    },
    about: {
      eyebrow: '01 / Sobre mim',
      statementFirst: 'Código com propósito.',
      statementSecond: 'Aprendizado contínuo.',
    },
    skills: {
      eyebrow: '02 / Stack e aprendizado',
    },
    projects: {
      eyebrow: '03 / Repositórios',
      studyNotice: 'Projeto de estudo em desenvolvimento.',
      verifiedSources: 'Fontes revisadas',
      pendingSources: 'Revisão de fontes',
      problem: 'Problema que resolve',
      technologies: 'Tecnologias',
      features: 'Principais funcionalidades',
      highlight: 'Diferencial técnico',
      pendingDetails: 'Os detalhes técnicos deste repositório estão em verificação.',
      readCaseStudy: 'Ler estudo de caso',
      readCaseStudyAria: (project) => `Ler estudo de caso: ${project}`,
      repository: 'Acessar GitHub',
      unknownField: 'Não informado nas fontes revisadas.',
    },
    services: {
      eyebrow: '04 / Serviços',
      cta: 'Precisa de algo específico ou quer discutir um projeto? Vamos conversar.',
      ctaButton: 'Falar sobre um serviço',
    },
    experience: {
      eyebrow: '05 / Trajetória',
      note: 'Linha do tempo qualitativa: datas e organizações são exibidas apenas quando confirmadas.',
      work: 'Experiência profissional',
      education: 'Formação',
    },
    contact: {
      eyebrow: '06 / Contato',
      channelsAria: 'Canais diretos de contato',
      channelsTitle: 'Canais diretos',
      channelsLead: 'Prefere falar diretamente? Utilize um dos canais oficiais abaixo.',
    },
    form: {
      unconfigured:
        'Envio pelo formulário desativado neste ambiente (endpoint não configurado). Nenhuma mensagem será enviada enquanto a integração estiver pendente. Use os canais diretos ao lado.',
      company: 'Empresa',
      name: 'Nome',
      email: 'E-mail',
      message: 'Mensagem',
      privacyBefore:
        'Seu nome, e-mail e mensagem são enviados ao Web3Forms e processados apenas para responder ao seu contato (veja ',
      privacyFile: 'docs/privacy.md',
      privacyAfter: ').',
      submit: 'Enviar mensagem',
      submitting: 'Enviando...',
    },
    caseStudy: {
      back: 'Voltar aos projetos',
      eyebrow: 'Estudo de caso',
      unavailableTitle: 'Estudo de caso indisponível',
      unavailableBody:
        'Este estudo de caso não está disponível no momento. Volte aos projetos para escolher outro.',
      publishedOn: 'Publicado em',
      readingTime: (minutes) => `${minutes} min de leitura`,
      repositoryAria: (project) => `Abrir repositório de ${project} no GitHub`,
      viewRepository: 'Ver repositório',
      discuss: 'Falar sobre este projeto',
      allProjects: 'Ver todos os projetos',
    },
    gallery: {
      title: 'Galeria',
      counter: (index, total) => `${index} de ${total}`,
      open: (caption) => `Abrir imagem: ${caption}`,
      close: 'Fechar galeria',
      previous: 'Imagem anterior',
      next: 'Próxima imagem',
      hint: 'Use as setas ← → para navegar e Esc para fechar.',
    },
  },
  en: {
    skipLink: 'Skip to content',
    header: {
      navigationLabel: 'Main navigation',
      brandHomeLabel: 'Home',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      language: 'Language',
      portuguese: 'Portuguese',
      english: 'English',
      themeLight: 'Switch to light theme',
      themeDark: 'Switch to dark theme',
    },
    hero: {
      socialsLead: 'Connect with Yohan',
      terminal: {
        toolbar: 'vallier.flux / workspace',
        comment: '// One idea. Many connections.',
        values: ['build', 'understand', 'connect'],
        pipeline: ['IDEA', 'CODE', 'SOLUTION'],
        badge: 'interfaces / data / connections',
      },
    },
    about: {
      eyebrow: '01 / About me',
      statementFirst: 'Code with purpose.',
      statementSecond: 'Continuous learning.',
    },
    skills: {
      eyebrow: '02 / Stack and learning',
    },
    projects: {
      eyebrow: '03 / Repositories',
      studyNotice: 'Study project in development.',
      verifiedSources: 'Sources reviewed',
      pendingSources: 'Source review',
      problem: 'Problem it solves',
      technologies: 'Technologies',
      features: 'Key features',
      highlight: 'Technical highlight',
      pendingDetails: 'Technical details for this repository are under verification.',
      readCaseStudy: 'Read case study',
      readCaseStudyAria: (project) => `Read case study: ${project}`,
      repository: 'View on GitHub',
      unknownField: 'Not provided in the reviewed sources.',
    },
    services: {
      eyebrow: '04 / Services',
      cta: 'Need something specific or want to discuss a project? Let’s talk.',
      ctaButton: 'Talk about a service',
    },
    experience: {
      eyebrow: '05 / Journey',
      note: 'Qualitative timeline: dates and organizations are shown only when confirmed.',
      work: 'Professional experience',
      education: 'Education',
    },
    contact: {
      eyebrow: '06 / Contact',
      channelsAria: 'Direct contact channels',
      channelsTitle: 'Direct channels',
      channelsLead: 'Prefer to talk directly? Use one of the official channels below.',
    },
    form: {
      unconfigured:
        'Form delivery is disabled in this environment (endpoint not configured). No message is sent while the integration is pending. Use the direct channels on the side.',
      company: 'Company',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      privacyBefore:
        'Your name, email and message are sent to Web3Forms and processed only to reply to your contact (see ',
      privacyFile: 'docs/privacy.md',
      privacyAfter: ').',
      submit: 'Send message',
      submitting: 'Sending...',
    },
    caseStudy: {
      back: 'Back to projects',
      eyebrow: 'Case study',
      unavailableTitle: 'Case study unavailable',
      unavailableBody:
        'This case study is not available right now. Go back to the projects to choose another one.',
      publishedOn: 'Published on',
      readingTime: (minutes) => `${minutes} min read`,
      repositoryAria: (project) => `Open ${project} repository on GitHub`,
      viewRepository: 'View repository',
      discuss: 'Talk about this project',
      allProjects: 'See all projects',
    },
    gallery: {
      title: 'Gallery',
      counter: (index, total) => `${index} of ${total}`,
      open: (caption) => `Open image: ${caption}`,
      close: 'Close gallery',
      previous: 'Previous image',
      next: 'Next image',
      hint: 'Use the ← → arrows to navigate and Esc to close.',
    },
  },
};
