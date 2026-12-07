import type { Evidence, Locale, SectionId, SiteConfig } from '../types/content';

/**
 * Baseline pública e determinística, compartilhável com a pré-renderização.
 * URLs de ambiente devem ser validadas pela camada de configuração antes
 * de substituir os valores null. Não habilitar envio apenas por haver URL.
 */
export const siteConfig: SiteConfig = {
  brand: 'VALLIER.FLUX',
  owner: 'Yohan Vallier',
  slogan: 'CODE. DATA. AUTOMATION.',
  email: 'yohanvallier01@gmail.com',
  github: 'https://github.com/YohanVallier',
  linkedin: 'https://www.linkedin.com/in/yohan-vallier-895a342b7/',
  siteUrl: null,
  contactEndpoint: null,
};

export const brandIdentity = {
  officialName: 'VALLIER FLUX',
  wordmark: siteConfig.brand,
  symbol: 'VF',
  slogan: siteConfig.slogan,
};

export interface SiteCopy {
  navigation: Array<{ id: SectionId; label: string }>;
  hero: {
    owner: string;
    professionalIdentity: string;
    title: string;
    subtitle: string;
    primaryAction: { label: string; href: string };
    secondaryAction: { label: string; href: string };
  };
  socialLinks: Array<{ id: 'github' | 'linkedin'; label: string; href: string }>;
  contact: {
    title: string;
    description: string;
    emailActionLabel: string;
    unconfiguredNotice: string;
    providerNotice: string;
    successNotice: string;
  };
  footer: {
    portfolioOf: string;
    backToStart: string;
  };
  seo: {
    title: string;
    description: string;
    socialDescription: string;
    language: string;
    locale: string;
    socialImageAlt: string;
  };
}

export const siteCopy: Record<Locale, SiteCopy> = {
  pt: {
    navigation: [
      { id: 'inicio', label: 'Início' },
      { id: 'sobre', label: 'Sobre' },
      { id: 'habilidades', label: 'Habilidades' },
      { id: 'projetos', label: 'Projetos' },
      { id: 'servicos', label: 'Serviços' },
      { id: 'experiencia', label: 'Experiência' },
      { id: 'contato', label: 'Contato' },
    ],
    hero: {
      owner: siteConfig.owner,
      professionalIdentity: 'Ciência de Dados · Automação · Desenvolvimento Full Stack',
      title: 'Transformando ideias em soluções digitais inteligentes.',
      subtitle:
        'Desenvolvedor com foco em Ciência de Dados, Automação e Full Stack. Construindo aplicações, otimizando processos e transformando dados em soluções.',
      primaryAction: { label: 'Explorar projetos', href: '#projetos' },
      secondaryAction: { label: 'Entrar em contato', href: '#contato' },
    },
    socialLinks: [
      { id: 'github', label: 'GitHub de Yohan Vallier', href: siteConfig.github },
      { id: 'linkedin', label: 'LinkedIn de Yohan Vallier', href: siteConfig.linkedin },
    ],
    contact: {
      title: 'Vamos construir algo interessante?',
      description:
        'Estou aberto a oportunidades, projetos freelance e colaborações envolvendo tecnologia, desenvolvimento e automação.',
      emailActionLabel: 'Enviar e-mail',
      unconfiguredNotice:
        'O envio pelo formulário ainda depende de configuração. Nenhuma mensagem será enviada por ele enquanto essa integração estiver pendente. Você pode entrar em contato por e-mail, GitHub ou LinkedIn.',
      providerNotice:
        'Quando o envio estiver habilitado, seu nome, e-mail e mensagem serão processados por um provedor externo de formulários, apenas para atender ao seu contato. Consulte o aviso de privacidade antes de enviar.',
      successNotice:
        'O provedor confirmou o recebimento da mensagem para processamento. Isso não garante a entrega na caixa de e-mail.',
    },
    footer: {
      portfolioOf: 'Portfólio de',
      backToStart: 'Voltar ao início',
    },
    seo: {
      title: 'VALLIER FLUX | Yohan Vallier',
      description:
        'VALLIER.FLUX — portfólio de Yohan Vallier. Ciência de Dados, Automação e Desenvolvimento Full Stack. CODE. DATA. AUTOMATION.',
      socialDescription:
        'Ciência de Dados, Automação e Desenvolvimento Full Stack. CODE. DATA. AUTOMATION.',
      language: 'pt-BR',
      locale: 'pt_BR',
      socialImageAlt: 'VALLIER.FLUX — Yohan Vallier — CODE. DATA. AUTOMATION.',
    },
  },
  en: {
    navigation: [
      { id: 'inicio', label: 'Home' },
      { id: 'sobre', label: 'About' },
      { id: 'habilidades', label: 'Skills' },
      { id: 'projetos', label: 'Projects' },
      { id: 'servicos', label: 'Services' },
      { id: 'experiencia', label: 'Experience' },
      { id: 'contato', label: 'Contact' },
    ],
    hero: {
      owner: siteConfig.owner,
      professionalIdentity: 'Data Science · Automation · Full-Stack Development',
      title: 'Turning ideas into intelligent digital solutions.',
      subtitle:
        'Developer focused on Data Science, Automation and Full Stack. Building applications, optimizing processes and turning data into solutions.',
      primaryAction: { label: 'Explore projects', href: '#projetos' },
      secondaryAction: { label: 'Get in touch', href: '#contato' },
    },
    socialLinks: [
      { id: 'github', label: 'Yohan Vallier on GitHub', href: siteConfig.github },
      { id: 'linkedin', label: 'Yohan Vallier on LinkedIn', href: siteConfig.linkedin },
    ],
    contact: {
      title: 'Shall we build something interesting?',
      description:
        'I am open to opportunities, freelance projects and collaborations involving technology, development and automation.',
      emailActionLabel: 'Send an email',
      unconfiguredNotice:
        'Form delivery still requires configuration. No message is sent through the form while this integration is pending. You can reach out by email, GitHub or LinkedIn.',
      providerNotice:
        'Once delivery is enabled, your name, email and message are processed by an external form provider only to handle your contact. Read the privacy notice before sending.',
      successNotice:
        'The provider confirmed that the message was received for processing. This does not guarantee delivery to the inbox.',
    },
    footer: {
      portfolioOf: 'Portfolio of',
      backToStart: 'Back to top',
    },
    seo: {
      title: 'VALLIER FLUX | Yohan Vallier',
      description:
        'VALLIER.FLUX — Yohan Vallier’s portfolio. Data Science, Automation and Full Stack Development. CODE. DATA. AUTOMATION.',
      socialDescription:
        'Data Science, Automation and Full Stack Development. CODE. DATA. AUTOMATION.',
      language: 'en',
      locale: 'en_US',
      socialImageAlt: 'VALLIER.FLUX — Yohan Vallier — CODE. DATA. AUTOMATION.',
    },
  },
};

export const siteEvidence: Evidence[] = [
  {
    sourceType: 'user_context',
    sourceUrl: null,
    commitSha: null,
    checkedAt: null,
    notes:
      'Marca final, identidade pessoal, textos do Hero e contato e URLs fornecidos pelo titular no contexto do projeto. Domínio e endpoint de formulário não fornecidos. Sem verificação independente dos canais.',
  },
];
