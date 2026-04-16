const { test, expect } = require('@playwright/test');

test.describe('Cases Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/cases.html');
    await page.waitForLoadState('networkidle');
  });

  test('titulo correto', async ({ page }) => {
    await expect(page).toHaveTitle('Muri | Experience Led Growth');
  });

  test('heading "My selected cases"', async ({ page }) => {
    await expect(page.locator('h1').filter({ hasText: 'My selected cases' })).toBeVisible();
  });

  test('exibe exatamente 3 projetos', async ({ page }) => {
    await expect(page.locator('.project-collection-item')).toHaveCount(3);
  });

  test('CSAT tem categoria UX Metrics', async ({ page }) => {
    await expect(
      page.locator('.project-collection-item').nth(0).locator('.category-acronym-text')
    ).toHaveText('UX Metrics');
  });

  test('Design Principles tem categoria Strategy', async ({ page }) => {
    await expect(
      page.locator('.project-collection-item').nth(1).locator('.category-acronym-text')
    ).toHaveText('Strategy');
  });

  test('Credit Card tem categoria Product Design', async ({ page }) => {
    await expect(
      page.locator('.project-collection-item').nth(2).locator('.category-acronym-text')
    ).toHaveText('Product Design');
  });

  test('filtros de categoria visiveis', async ({ page }) => {
    const filterTexts = await page.locator('.w-dyn-items .w-dyn-item a').allTextContents();
    expect(filterTexts.some((t) => t.includes('UX Metrics'))).toBe(true);
    expect(filterTexts.some((t) => t.includes('Strategy'))).toBe(true);
    expect(filterTexts.some((t) => t.includes('Product Design'))).toBe(true);
  });

  test('hover no CSAT — background-color definido corretamente', async ({ page }) => {
    const bgEl = page.locator('.project-collection-item').nth(0).locator('.project-bg-color');
    const style = await bgEl.getAttribute('style');
    expect(style).toContain('rgb(188, 252, 104)');
    expect(style).toContain('opacity: 0');
  });
});
