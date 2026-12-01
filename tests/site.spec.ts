import { test, expect } from '@playwright/test';

const paths = [
  '/',
  '/index.html',
  '/instituto.html',
  '/projetos.html',
  '/galeria.html',
  '/captacao.html',
  '/transparencia.html',
  '/regulamento-campanhas.html',
  '/editais.html?pg=2',
  '/editais?pg=3',
  '/contato.html',
  '/cadastrese.html',
];
test('regulamento em HTML, sumário e retorno à transparência', async ({ page }) => {
  await page.goto('/transparencia.html');
  await page.getByRole('link', { name: 'Ler regulamento' }).click();
  await expect(page).toHaveURL(/\/regulamento-campanhas.html$/);
  await expect(page).toHaveTitle('Regulamento de campanhas institucionais – Instituto IVEM');
  await expect(page.getByRole('article').locator('section')).toHaveCount(18);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'REGULAMENTO GERAL DE CAMPANHAS INSTITUCIONAIS',
  );
  await page
    .getByRole('navigation', { name: 'Neste regulamento' })
    .getByRole('link', { name: '16. DAS DISPOSIÇÕES FINAIS' })
    .click();
  await expect(page.locator('#clausula-16')).toBeInViewport();
  await page.reload();
  await expect(page.locator('#clausula-16')).toBeInViewport();
  await page.getByRole('link', { name: 'Voltar para Transparência' }).click();
  await expect(page.locator('#regulamento-campanhas')).toBeInViewport();
});
test('rotas diretas, atualização, títulos e responsividade', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 950 });
    for (const path of paths) {
      await page.goto(path);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('main')).toBeVisible();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      ).toBeTruthy();
    }
  }
  await page.goto('/editais.html?pg=2');
  await page.reload();
  await expect(page.getByText('Página solicitada: 2.', { exact: false })).toBeVisible();
  expect(errors).toEqual([]);
});
test('menu móvel, carrossel, galeria e âncoras', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Abrir menu' }).click();
  await expect(
    page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Cadastre-se' }),
  ).toBeVisible();
  await page
    .getByRole('navigation', { name: 'Principal' })
    .getByRole('link', { name: 'Projetos', exact: true })
    .click();
  await expect(page).toHaveURL(/projetos.html/);
  await page.goto('/');
  await page.getByRole('button', { name: 'Próximo slide' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Saúde, inclusão e cidadania');
  await page.goto('/projetos.html#vida-ativa');
  await expect(page.locator('#vida-ativa')).toBeInViewport();
  await page.goto('/galeria.html');
  const first = page.getByRole('button', { name: /^Ampliar:/ }).first();
  await first.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(first).toBeFocused();
});
test('documentos reais, matrícula externa e formulário', async ({ page, request }) => {
  await page.goto('/transparencia.html');
  for (const link of await page.locator('a[download]').all()) {
    const response = await request.get((await link.getAttribute('href'))!);
    expect(response.ok()).toBeTruthy();
    expect(response.headers()['content-type']).not.toContain('text/html');
  }
  await page.goto('/cadastrese.html');
  await expect(page.getByRole('link', { name: 'Acessar sistema de matrícula' })).toHaveAttribute(
    'href',
    'https://institutoivem.com.br/sistema/aluno/cadastro.php',
  );
  await page.goto('/contato.html');
  await page.getByLabel('Nome completo').fill('Teste');
  await page.getByLabel('E-mail *', { exact: true }).fill('teste@example.com');
  await page.getByLabel('Assunto').fill('Parceria & esporte');
  await page.getByLabel('Mensagem').fill('Olá, IVEM!');
  await page.getByRole('button', { name: 'Abrir aplicativo de e-mail' }).click();
  await expect(page.getByRole('status')).toContainText('Nenhuma mensagem foi enviada pelo site');
});
