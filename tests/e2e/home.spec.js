const { test, expect } = require('@playwright/test');

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/index.html');
    await page.waitForLoadState('networkidle');
  });

  test('titulo correto', async ({ page }) => {
    await expect(page).toHaveTitle('Muri | Experience Led Growth');
  });

  test('exibe exatamente 3 projetos', async ({ page }) => {
    await expect(page.locator('.project-collection-item')).toHaveCount(3);
  });

  test('CSAT Implementation com link correto', async ({ page }) => {
    const link = page.locator('a[href="project/experience-measurement.html"]').first();
    await expect(link).toContainText('CSAT Implementation');
  });

  test('Design Principles com link correto', async ({ page }) => {
    const link = page.locator('a[href="project/design-principles.html"]').first();
    await expect(link).toContainText('Design Principles');
  });

  test('Credit Card Product com link correto', async ({ page }) => {
    const link = page.locator('a[href="project/credit-card-product.html"]').first();
    await expect(link).toContainText('Credit Card Product');
  });

  test('background-color do CSAT e rgb(188, 252, 104)', async ({ page }) => {
    const style = await page.locator('.project-collection-item').nth(0).locator('.project-bg-color').getAttribute('style');
    expect(style).toContain('rgb(188, 252, 104)');
  });

  test('background-color do Design Principles e rgba(255, 132, 0, 0.8)', async ({ page }) => {
    const style = await page.locator('.project-collection-item').nth(1).locator('.project-bg-color').getAttribute('style');
    expect(style).toContain('rgba(255, 132, 0, 0.8)');
  });

  test('background-color do Credit Card e rgb(255, 200, 0)', async ({ page }) => {
    const style = await page.locator('.project-collection-item').nth(2).locator('.project-bg-color').getAttribute('style');
    expect(style).toContain('rgb(255, 200, 0)');
  });

  test('nav links existem', async ({ page }) => {
    await expect(page.locator('a[href="about.html"]').first()).toBeVisible();
    await expect(page.locator('a[href="cases.html"]').first()).toBeVisible();
    await expect(page.locator('a[href="contact.html"]').first()).toBeVisible();
  });
});
