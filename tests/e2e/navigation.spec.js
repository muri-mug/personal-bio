const { test, expect } = require('@playwright/test');

test.describe('Navigation', () => {
  test('home -> projeto via click', async ({ page }) => {
    await page.goto('/index.html');
    await page.waitForLoadState('networkidle');
    await page.locator('a[href="project/experience-measurement.html"]').first().click();
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/experience-measurement\.html/);
    await expect(page).toHaveTitle('CSAT Implementation | Muri');
  });

  test('cases -> projeto via click', async ({ page }) => {
    await page.goto('/cases.html');
    await page.waitForLoadState('networkidle');
    await page.locator('a[href="project/design-principles.html"]').first().click();
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/design-principles\.html/);
    await expect(page).toHaveTitle('Design Principles | Muri');
  });

  test('"All Projects" volta para cases — a partir do CSAT', async ({ page }) => {
    await page.goto('/project/experience-measurement.html');
    await page.waitForLoadState('networkidle');
    await page.locator('a', { hasText: 'All Projects' }).click();
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/cases\.html/);
  });

  test('"All Projects" volta para cases — a partir do Design Principles', async ({ page }) => {
    await page.goto('/project/design-principles.html');
    await page.waitForLoadState('networkidle');
    await page.locator('a', { hasText: 'All Projects' }).click();
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/cases\.html/);
  });

  test('"All Projects" volta para cases — a partir do Credit Card', async ({ page }) => {
    await page.goto('/project/credit-card-product.html');
    await page.waitForLoadState('networkidle');
    await page.locator('a', { hasText: 'All Projects' }).click();
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/cases\.html/);
  });

  test('"Other Projects" navega para outro projeto', async ({ page }) => {
    await page.goto('/project/credit-card-product.html');
    await page.waitForLoadState('networkidle');
    const otherLink = page.locator('[role="list"].project-collection-list').last().locator('a').first();
    await otherLink.click();
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/experience-measurement\.html/);
  });

  test('nav "Cases" da home vai para cases.html', async ({ page }) => {
    await page.goto('/index.html');
    await page.waitForLoadState('networkidle');
    await page.locator('a[href="cases.html"]').first().click();
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/cases\.html/);
  });
});
