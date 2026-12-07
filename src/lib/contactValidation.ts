import { contactMessages } from '../content/contactMessages';
import type { Locale } from '../types/content';

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
  company?: string; // honeypot
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactPayload, string>>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactPayload(
  payload: ContactPayload,
  locale: Locale = 'pt',
): ValidationResult {
  const errors: Partial<Record<keyof ContactPayload, string>> = {};
  const messages = contactMessages[locale].validation;

  const name = (payload.name ?? '').trim();
  const email = (payload.email ?? '').trim();
  const message = (payload.message ?? '').trim();

  if (name.length < 2) {
    errors.name = messages.nameMin;
  } else if (name.length > 100) {
    errors.name = messages.nameMax;
  }

  if (!email) {
    errors.email = messages.emailRequired;
  } else if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    errors.email = messages.emailInvalid;
  }

  if (message.length < 10) {
    errors.message = messages.messageMin;
  } else if (message.length > 5000) {
    errors.message = messages.messageMax;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
