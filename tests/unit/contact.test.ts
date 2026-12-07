import { describe, expect, it, vi } from 'vitest';
import { submitContactForm } from '../../src/services/contact';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/test-id';

const payload = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  message: 'Gostaria de conversar sobre automação de pipelines de dados.',
};

type FetchCall = [input: string, init: RequestInit];

function mockFetch(responseBody: unknown, status = 200): typeof fetch {
  return vi.fn(async () => ({
    ok: status >= 200 && status < 300,
    status,
    json: async () => responseBody,
  })) as unknown as typeof fetch;
}

function readBody(fetchMock: typeof fetch): Record<string, unknown> {
  const calls = (fetchMock as unknown as { mock: { calls: FetchCall[] } }).mock.calls;
  const first = calls[0];
  if (!first) throw new Error('fetch não foi chamado');
  return JSON.parse(String(first[1].body)) as Record<string, unknown>;
}

describe('submitContactForm', () => {
  it('envia pelo Web3Forms incluindo a access_key e confirma success', async () => {
    const fetchMock = mockFetch({ success: true });
    const result = await submitContactForm(payload, fetchMock, WEB3FORMS_ENDPOINT, 'chave-publica');

    expect(result.status).toBe('success');
    expect(readBody(fetchMock)).toMatchObject({
      access_key: 'chave-publica',
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      replyto: 'ada@example.com',
    });
  });

  it('mantém o envio desabilitado no Web3Forms sem chave', async () => {
    const fetchMock = mockFetch({ success: true });
    const result = await submitContactForm(payload, fetchMock, WEB3FORMS_ENDPOINT, '');

    expect(result.status).toBe('unconfigured');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('mantém o Formspree funcionando com a resposta { ok: true }', async () => {
    const fetchMock = mockFetch({ ok: true });
    const result = await submitContactForm(payload, fetchMock, FORMSPREE_ENDPOINT);

    expect(result.status).toBe('success');
    expect(readBody(fetchMock)).toEqual({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      message: payload.message,
    });
  });

  it('descarta o envio quando o honeypot está preenchido', async () => {
    const fetchMock = mockFetch({ success: true });
    const result = await submitContactForm(
      { ...payload, company: 'spam-bot' },
      fetchMock,
      WEB3FORMS_ENDPOINT,
      'chave-publica',
    );

    expect(result.status).toBe('success');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('traduz 429 em rate_limited sem expor detalhes do provedor', async () => {
    const fetchMock = mockFetch({ success: false }, 429);
    const result = await submitContactForm(payload, fetchMock, WEB3FORMS_ENDPOINT, 'chave-publica');

    expect(result.status).toBe('rate_limited');
    expect(result.message).not.toMatch(/web3forms/i);
  });
});
