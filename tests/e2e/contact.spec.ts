import { expect, test } from '@playwright/test';

function isSubmission(method: string): boolean {
  return !['GET', 'HEAD', 'OPTIONS'].includes(method);
}

test('formulário pendente mantém campos editáveis e não envia mensagens', async ({ page }) => {
  await page.goto('/#contato');
  const contact = page.locator('section#contato');
  const form = contact.locator('form');
  const submit = form.getByRole('button', { name: /enviar/i });
  if (!(await submit.isDisabled())) {
    test.skip(true, 'build com chave pública do Web3Forms configurada');
  }

  const attemptedSubmissions: string[] = [];
  page.on('request', (request) => {
    if (isSubmission(request.method())) {
      attemptedSubmissions.push(`${request.method()} ${new URL(request.url()).origin}`);
    }
  });
  await page.route('**/*', async (route) => {
    if (isSubmission(route.request().method())) {
      await route.abort('blockedbyclient');
      return;
    }
    await route.continue();
  });
  await expect(
    contact.getByRole('heading', { name: 'Vamos construir algo interessante?' }),
  ).toBeVisible();
  await expect(contact).toContainText(/configura[çc][aã]o|n[aã]o configurado|pendente/i);
  await expect(submit).toBeDisabled();

  const name = form.getByLabel(/nome/i);
  const email = form.getByLabel(/e-?mail/i);
  const message = form.getByLabel(/mensagem/i);
  await expect(name).toBeEditable();
  await expect(email).toBeEditable();
  await expect(message).toBeEditable();
  await name.fill('Pessoa de teste');
  await email.fill('teste@example.invalid');
  await message.fill('Mensagem sintética de teste. Não enviar.');
  await email.press('Enter');
  await expect(message).toHaveValue('Mensagem sintética de teste. Não enviar.');
  await expect(submit).toBeDisabled();
  expect(attemptedSubmissions).toEqual([]);
});

test('formulário configurado exibe envio, sucesso e limpa os campos', async ({ page }) => {
  await page.goto('/#contato');
  const form = page.locator('section#contato form');
  const submit = form.getByRole('button', { name: /enviar mensagem/i });
  if (await submit.isDisabled()) {
    test.skip(true, 'build sem chave pública do Web3Forms');
  }

  await page.route('**/*', async (route) => {
    if (isSubmission(route.request().method())) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true }),
      });
      return;
    }
    await route.continue();
  });

  await form.getByLabel(/nome/i).fill('Pessoa de teste');
  await form.getByLabel(/e-?mail/i).fill('teste@example.invalid');
  await form.getByLabel(/mensagem/i).fill('Mensagem sintética de teste. Não enviar ao provedor.');
  await submit.click();

  await expect(form.getByText(/mensagem enviada com sucesso/i)).toBeVisible();
  await expect(form.getByLabel(/nome/i)).toHaveValue('');
  await expect(form.getByLabel(/mensagem/i)).toHaveValue('');
});

test('formulário configurado exibe erro e preserva os dados quando o envio falha', async ({
  page,
}) => {
  await page.goto('/#contato');
  const form = page.locator('section#contato form');
  const submit = form.getByRole('button', { name: /enviar mensagem/i });
  if (await submit.isDisabled()) {
    test.skip(true, 'build sem chave pública do Web3Forms');
  }

  await page.route('**/*', async (route) => {
    if (isSubmission(route.request().method())) {
      await route.fulfill({ status: 500, body: '' });
      return;
    }
    await route.continue();
  });

  await form.getByLabel(/nome/i).fill('Pessoa de teste');
  await form.getByLabel(/e-?mail/i).fill('teste@example.invalid');
  await form.getByLabel(/mensagem/i).fill('Mensagem sintética de teste. Não enviar ao provedor.');
  await submit.click();

  await expect(form.getByText(/não foi possível concluir o envio/i)).toBeVisible();
  await expect(form.getByLabel(/nome/i)).toHaveValue('Pessoa de teste');
  await expect(form.getByLabel(/mensagem/i)).toHaveValue(
    'Mensagem sintética de teste. Não enviar ao provedor.',
  );
});

test('canais diretos apontam para os endereços informados', async ({ page }) => {
  await page.goto('/#contato');
  const contact = page.locator('section#contato');
  const destinations = [
    'mailto:yohanvallier01@gmail.com',
    'https://github.com/YohanVallier',
    'https://www.linkedin.com/in/yohan-vallier-895a342b7/',
  ];
  for (const href of destinations) {
    const link = contact.locator(`a[href="${href}"]`).first();
    await expect(link).toBeVisible();
    if ((await link.getAttribute('target')) === '_blank') {
      const rel = (await link.getAttribute('rel'))?.split(/\s+/) ?? [];
      expect(rel).toContain('noopener');
      expect(rel).toContain('noreferrer');
    }
  }
});
