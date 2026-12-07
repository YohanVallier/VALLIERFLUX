import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { useId, useState, type ChangeEvent, type FormEvent } from 'react';
import type { ContactPayload } from '../../lib/contactValidation';
import { uiCopy } from '../../content/ui';
import { useLocale } from '../../i18n/locale';
import {
  type ContactSubmitStatus,
  isContactConfigured,
  submitContactForm,
} from '../../services/contact';
import { Button } from '../ui/Button';
import styles from './ContactForm.module.css';

export interface ContactFormProps {
  configured?: boolean | undefined;
  endpoint?: string | undefined;
}

const ERROR_STATUSES: ContactSubmitStatus[] = [
  'validation_error',
  'rate_limited',
  'timeout',
  'network_error',
  'server_error',
];

export function ContactForm({ endpoint, configured }: ContactFormProps) {
  const locale = useLocale();
  const ui = uiCopy[locale].form;
  const isEnabled = configured ?? isContactConfigured(endpoint);
  const baseId = useId();
  const nameId = `${baseId}-name`;
  const emailId = `${baseId}-email`;
  const messageId = `${baseId}-message`;
  const honeypotId = `${baseId}-company`;
  const statusId = `${baseId}-status`;

  const [formData, setFormData] = useState<ContactPayload>({
    name: '',
    email: '',
    message: '',
    company: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof ContactPayload, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<ContactSubmitStatus | null>(null);
  const [feedback, setFeedback] = useState<string>('');

  const isSuccess = status === 'success';
  const isError = status !== null && ERROR_STATUSES.includes(status);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name as keyof ContactPayload]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name as keyof ContactPayload];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isEnabled || submitting) return;

    setSubmitting(true);
    setFeedback('');
    setStatus(null);

    const result = await submitContactForm(formData, fetch, endpoint, undefined, locale);
    setSubmitting(false);
    setStatus(result.status);
    setFeedback(result.message);

    if (result.fieldErrors) {
      setFieldErrors(result.fieldErrors);
    }

    if (result.status === 'success') {
      setFormData({ name: '', email: '', message: '', company: '' });
      setFieldErrors({});
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-describedby={statusId}
      aria-busy={submitting}
      className={`${styles.form} ${isEnabled ? '' : styles.formDisabled}`.trim()}
    >
      {!isEnabled && (
        <div role="status" className={styles.notice}>
          {ui.unconfigured}
        </div>
      )}

      {/* Honeypot anti-spam oculto */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor={honeypotId}>{ui.company}</label>
        <input
          id={honeypotId}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.company ?? ''}
          onChange={handleChange}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor={nameId}>{ui.name}</label>
        <input
          id={nameId}
          name="name"
          type="text"
          autoComplete="name"
          required
          minLength={2}
          maxLength={100}
          disabled={submitting}
          value={formData.name}
          onChange={handleChange}
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={fieldErrors.name ? `${nameId}-error` : undefined}
        />
        {fieldErrors.name && (
          <p id={`${nameId}-error`} role="alert" className={styles.error}>
            {fieldErrors.name}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor={emailId}>{ui.email}</label>
        <input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          disabled={submitting}
          value={formData.email}
          onChange={handleChange}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? `${emailId}-error` : undefined}
        />
        {fieldErrors.email && (
          <p id={`${emailId}-error`} role="alert" className={styles.error}>
            {fieldErrors.email}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor={messageId}>{ui.message}</label>
        <textarea
          id={messageId}
          name="message"
          rows={5}
          required
          minLength={10}
          maxLength={5000}
          disabled={submitting}
          value={formData.message}
          onChange={handleChange}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? `${messageId}-error` : undefined}
        />
        {fieldErrors.message && (
          <p id={`${messageId}-error`} role="alert" className={styles.error}>
            {fieldErrors.message}
          </p>
        )}
      </div>

      <p className={styles.privacy}>
        {ui.privacyBefore}
        <code>{ui.privacyFile}</code>
        {ui.privacyAfter}
      </p>

      <div className={styles.actions}>
        <Button type="submit" disabled={!isEnabled || submitting}>
          {submitting && <Loader2 className={styles.spinner} aria-hidden="true" />}
          <span>{submitting ? ui.submitting : ui.submit}</span>
        </Button>
      </div>

      <div
        id={statusId}
        aria-live={isError ? 'assertive' : 'polite'}
        aria-atomic="true"
        className={styles.statusRegion}
      >
        {feedback && (isSuccess || isError) && (
          <p
            role={isSuccess ? 'status' : 'alert'}
            className={`${styles.feedback} ${isSuccess ? styles.feedbackSuccess : styles.feedbackError}`}
          >
            <span className={styles.feedbackIcon} aria-hidden="true">
              {isSuccess ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            </span>
            <span>{feedback}</span>
          </p>
        )}
      </div>
    </form>
  );
}
