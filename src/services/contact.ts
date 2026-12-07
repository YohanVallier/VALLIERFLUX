import { contactMessages } from '../content/contactMessages';
import type { Locale } from '../types/content';
import { type ContactPayload, validateContactPayload } from '../lib/contactValidation';

export type ContactSubmitStatus =
  | 'success'
  | 'unconfigured'
  | 'validation_error'
  | 'rate_limited'
  | 'timeout'
  | 'network_error'
  | 'server_error';

export interface ContactSubmitResult {
  status: ContactSubmitStatus;
  message: string;
  fieldErrors?: Partial<Record<keyof ContactPayload, string>>;
}

const REQUEST_TIMEOUT_MS = 15_000;
const FORMSPREE_ENDPOINT_REGEX = /^https:\/\/formspree\.io\/f\/[A-Za-z0-9_-]+$/;
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export function isWeb3FormsEndpoint(endpoint: string): boolean {
  return endpoint.trim() === WEB3FORMS_ENDPOINT;
}

/** Aceita os endpoints públicos suportados; a chave do Web3Forms é validada à parte. */
export function isValidContactEndpoint(endpoint: string): boolean {
  const value = endpoint.trim();
  return FORMSPREE_ENDPOINT_REGEX.test(value) || value === WEB3FORMS_ENDPOINT;
}

export function getContactEndpoint(): string {
  const raw = import.meta.env?.VITE_CONTACT_ENDPOINT ?? '';
  return typeof raw === 'string' ? raw.trim() : '';
}

/** Chave pública do Web3Forms (alias do e-mail de destino, não é segredo). */
export function getContactAccessKey(): string {
  const raw = import.meta.env?.VITE_CONTACT_ACCESS_KEY ?? '';
  return typeof raw === 'string' ? raw.trim() : '';
}

export function isContactConfigured(endpointOverride?: string | undefined): boolean {
  const endpoint = (endpointOverride ?? getContactEndpoint()).trim();
  if (!isValidContactEndpoint(endpoint)) return false;
  return isWeb3FormsEndpoint(endpoint) ? getContactAccessKey().length > 0 : true;
}

export async function submitContactForm(
  payload: ContactPayload,
  fetchImpl: typeof fetch = fetch,
  endpointOverride?: string | undefined,
  accessKeyOverride?: string | undefined,
  locale: Locale = 'pt',
): Promise<ContactSubmitResult> {
  const messages = contactMessages[locale];
  const endpoint = (endpointOverride ?? getContactEndpoint()).trim();
  const accessKey = (accessKeyOverride ?? getContactAccessKey()).trim();
  const usesWeb3Forms = isWeb3FormsEndpoint(endpoint);

  if (!isValidContactEndpoint(endpoint) || (usesWeb3Forms && !accessKey)) {
    return {
      status: 'unconfigured',
      message: messages.unconfigured,
    };
  }

  // Honeypot preenchido: descarta silenciosamente sem vazar detalhes
  if (payload.company && payload.company.trim().length > 0) {
    return {
      status: 'success',
      message: messages.honeypotSuccess,
    };
  }

  const validation = validateContactPayload(payload, locale);
  if (!validation.valid) {
    return {
      status: 'validation_error',
      message: messages.validationSummary,
      fieldErrors: validation.errors,
    };
  }

  const fields = {
    name: payload.name.trim(),
    email: payload.email.trim(),
    message: payload.message.trim(),
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(
        usesWeb3Forms
          ? {
              access_key: accessKey,
              subject: messages.subject,
              replyto: fields.email,
              ...fields,
            }
          : fields,
      ),
      signal: controller.signal,
    });

    if (response.status === 429) {
      return {
        status: 'rate_limited',
        message: messages.rateLimited,
      };
    }

    if (!response.ok) {
      return {
        status: 'server_error',
        message: messages.serverError,
      };
    }

    const data = (await response.json().catch(() => null)) as {
      ok?: boolean;
      success?: boolean;
    } | null;
    if (data?.ok !== true && data?.success !== true) {
      return {
        status: 'server_error',
        message: messages.notConfirmed,
      };
    }

    return {
      status: 'success',
      message: messages.success,
    };
  } catch (err) {
    if ((err as Error)?.name === 'AbortError') {
      return {
        status: 'timeout',
        message: messages.timeout,
      };
    }
    return {
      status: 'network_error',
      message: messages.networkError,
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
