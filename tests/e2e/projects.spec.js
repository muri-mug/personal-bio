const { test, expect } = require('@playwright/test');

const projects = [
  {
    file: '/project/experience-measurement.html',
    title: 'CSAT Implementation | Muri',
    category: 'UX Metrics',
    projectName: 'CSAT Implementation',
    work: 'Metrics',
    richTextContains: 'CSAT',
    blockquoteContains: 'metrics',
    otherCount: 2,
  },
  {
    file: '/project/design-principles.html',
    title: 'Design Principles | Muri',
    category: 'Strategy',
    projectName: 'Design Principles',
    work: 'Brand',
    richTextContains: 'Manifesto',
    blockquoteContains: 'excellence',
    otherCount: 2,
  },
  {
    file: '/project/credit-card-product.html',
    title: 'Credit Card Product | Muri',
    category: 'Product Design',
    projectName: 'Credit Card Product',
    work: 'Product Design',
    richTextContains: 'redesign',
    blockquoteContains: 'aesthetics',
    otherCount: 2,
  },
];

projects.forEach(({ file, title, category, projectName, work, richTextContains, blockquoteContains, otherCount }) => {
  test.describe(`Project: ${projectName}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(file);
      await page.waitForLoadState('networkidle');
    });

    test('titulo da pagina correto', async ({ page }) => {
      await expect(page).toHaveTitle(title);
    });

    test('categoria correta no hero', async ({ page }) => {
      await expect(page.locator('p.white').filter({ hasText: category })).toBeVisible();
    });

    test('nome do projeto no hero', async ({ page }) => {
      await expect(page.locator('h2.white').filter({ hasText: projectName })).toBeVisible();
    });

    test('client Will Bank visivel', async ({ page }) => {
      await expect(page.locator('text=Will Bank')).toBeVisible();
    });

    test('tipo de trabalho visivel', async ({ page }) => {
      await expect(page.locator('text=' + work).first()).toBeVisible();
    });

    test('rich text com conteudo', async ({ page }) => {
      const richText = page.locator('.content-details.w-richtext');
      await expect(richText).toBeVisible();
      const text = await richText.textContent();
      expect(text.toLowerCase()).toContain(richTextContains.toLowerCase());
    });

    test('blockquote visivel com conteudo', async ({ page }) => {
      const bq = page.locator('blockquote');
      await expect(bq).toBeVisible();
      const text = await bq.textContent();
      expect(text.toLowerCase()).toContain(blockquoteContains.toLowerCase());
    });

    test('link "All Projects" presente', async ({ page }) => {
      await expect(page.locator('a', { hasText: 'All Projects' })).toBeVisible();
    });

    test(`secao "Other Projects" com ${otherCount} itens`, async ({ page }) => {
      await expect(page.locator('h2', { hasText: 'Other Projects' })).toBeVisible();
      await expect(page.locator('[role="list"].project-collection-list').last().locator('.project-collection-item')).toHaveCount(otherCount);
    });

    test('imagens do projeto carregadas', async ({ page }) => {
      const images = page.locator('.project-image-grid-item img');
      const count = await images.count();
      expect(count).toBeGreaterThan(0);
    });
  });
});
