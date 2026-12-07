import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ContactForm } from '../../src/components/contact/ContactForm';

function fillValidForm() {
  fireEvent.change(screen.getByLabelText(/nome/i), {
    target: { value: 'Grace Hopper' },
  });
  fireEvent.change(screen.getByLabelText(/e-mail/i), {
    target: { value: 'grace@example.com' },
  });
  fireEvent.change(screen.getByLabelText(/mensagem/i), {
    target: { value: 'Precisamos estruturar uma integração de dados.' },
  });
}

describe('ContactForm', () => {
  it('mantém botão desabilitado e campos editáveis quando endpoint não está configurado', () => {
    render(<ContactForm configured={false} />);
    const button = screen.getByRole('button', { name: /enviar mensagem/i });
    expect(button).toBeDisabled();
    expect(screen.getByLabelText(/nome/i)).toBeEnabled();
    expect(screen.getByLabelText(/e-mail/i)).toBeEnabled();
    expect(screen.getByLabelText(/mensagem/i)).toBeEnabled();
    expect(screen.getByRole('status')).toHaveTextContent(/não configurado/i);
  });

  it('exibe erros de validação ao submeter formulário vazio quando configurado', async () => {
    render(<ContactForm configured={true} endpoint="https://formspree.io/f/test-id" />);
    const button = screen.getByRole('button', { name: /enviar mensagem/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getAllByRole('alert').length).toBeGreaterThanOrEqual(3);
    });
  });

  it('mostra o estado de envio e bloqueia o botão durante a requisição', async () => {
    let resolveFetch: (value: unknown) => void = () => undefined;
    const fetchMock = vi.fn(
      () =>
        new Promise((resolve) => {
          resolveFetch = resolve;
        }),
    );
    vi.stubGlobal('fetch', fetchMock);

    render(<ContactForm configured={true} endpoint="https://formspree.io/f/test-id" />);
    fillValidForm();
    fireEvent.click(screen.getByRole('button', { name: /enviar mensagem/i }));

    const sendingButton = await screen.findByRole('button', { name: /enviando/i });
    expect(sendingButton).toBeDisabled();
    expect(sendingButton.closest('form')).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByLabelText(/nome/i)).toBeDisabled();

    resolveFetch({ ok: true, status: 200, json: async () => ({ ok: true }) });

    await waitFor(() => {
      expect(screen.getByText(/mensagem enviada com sucesso/i)).toBeInTheDocument();
    });
  });

  it('exibe estado de sucesso e limpa os campos quando o provedor confirma', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ ok: true }),
    });
    vi.stubGlobal('fetch', fetchMock);

    render(<ContactForm configured={true} endpoint="https://formspree.io/f/test-id" />);
    fillValidForm();
    fireEvent.click(screen.getByRole('button', { name: /enviar mensagem/i }));

    await waitFor(() => {
      expect(screen.getByText(/mensagem enviada com sucesso/i)).toBeInTheDocument();
    });
    expect(screen.getByLabelText(/nome/i)).toHaveValue('');
    expect(screen.getByLabelText(/mensagem/i)).toHaveValue('');
  });

  it('exibe estado de erro, anuncia e preserva os dados quando a conexão falha', async () => {
    const fetchMock = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));
    vi.stubGlobal('fetch', fetchMock);

    render(<ContactForm configured={true} endpoint="https://formspree.io/f/test-id" />);
    fillValidForm();
    fireEvent.click(screen.getByRole('button', { name: /enviar mensagem/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/falha de conexão/i);
    });
    expect(screen.getByLabelText(/nome/i)).toHaveValue('Grace Hopper');
    expect(screen.getByLabelText(/mensagem/i)).toHaveValue(
      'Precisamos estruturar uma integração de dados.',
    );
  });
});
