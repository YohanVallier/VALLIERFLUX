import type { Locale } from '../types/content';

export interface ContactMessages {
  validation: {
    nameMin: string;
    nameMax: string;
    emailRequired: string;
    emailInvalid: string;
    messageMin: string;
    messageMax: string;
  };
  unconfigured: string;
  honeypotSuccess: string;
  validationSummary: string;
  rateLimited: string;
  serverError: string;
  notConfirmed: string;
  success: string;
  timeout: string;
  networkError: string;
  subject: string;
}

export const contactMessages: Record<Locale, ContactMessages> = {
  pt: {
    validation: {
      nameMin: 'Informe seu nome com pelo menos 2 caracteres.',
      nameMax: 'O nome deve ter no máximo 100 caracteres.',
      emailRequired: 'Informe um endereço de e-mail.',
      emailInvalid: 'Informe um endereço de e-mail válido.',
      messageMin: 'Escreva uma mensagem com pelo menos 10 caracteres.',
      messageMax: 'A mensagem deve ter no máximo 5000 caracteres.',
    },
    unconfigured:
      'O formulário direto está temporariamente indisponível neste ambiente. Utilize o e-mail direto abaixo.',
    honeypotSuccess: 'Mensagem recebida.',
    validationSummary: 'Revise os campos destacados antes de enviar.',
    rateLimited:
      'Muitas tentativas em sequência. Aguarde alguns instantes ou utilize o e-mail direto.',
    serverError: 'Não foi possível concluir o envio agora. Tente novamente ou use o e-mail direto.',
    notConfirmed:
      'O serviço de entrega não confirmou o recebimento. Verifique os dados ou use o e-mail direto.',
    success: 'Mensagem enviada com sucesso. O provedor confirmou o recebimento para processamento.',
    timeout:
      'O tempo limite de envio expirou (15s). Verifique sua conexão ou utilize o e-mail direto.',
    networkError:
      'Falha de conexão ao enviar a mensagem. Tente novamente ou utilize o e-mail direto.',
    subject: 'Novo contato — VALLIER.FLUX',
  },
  en: {
    validation: {
      nameMin: 'Enter your name with at least 2 characters.',
      nameMax: 'The name must have at most 100 characters.',
      emailRequired: 'Enter an email address.',
      emailInvalid: 'Enter a valid email address.',
      messageMin: 'Write a message with at least 10 characters.',
      messageMax: 'The message must have at most 5000 characters.',
    },
    unconfigured:
      'Direct form delivery is temporarily unavailable in this environment. Use the direct email below.',
    honeypotSuccess: 'Message received.',
    validationSummary: 'Review the highlighted fields before sending.',
    rateLimited: 'Too many attempts in a row. Wait a moment or use the direct email.',
    serverError: 'The message could not be sent right now. Try again or use the direct email.',
    notConfirmed:
      'The delivery service did not confirm receipt. Check the data or use the direct email.',
    success: 'Message sent successfully. The provider confirmed receipt for processing.',
    timeout: 'The 15s sending timeout expired. Check your connection or use the direct email.',
    networkError:
      'Connection failure while sending the message. Try again or use the direct email.',
    subject: 'New contact — VALLIER.FLUX',
  },
};
