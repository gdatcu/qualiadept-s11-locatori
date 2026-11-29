import { test, expect } from '@playwright/test';

test('locatorii semantici rezistă la schimbarea ID-urilor', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);

  // „Redesign”: ID-urile se schimbă; aplicația păstrează referințele JS
  await page.evaluate(() => {
    for (const id of ['task-list', 'task-name', 'task-priority']) {
      document.getElementById(id)?.setAttribute('id', `${id}-v2`);
    }
  });

  await page.getByPlaceholder('validare login').fill('După redesign');
  await page.getByLabel('Prioritate', { exact: true }).selectOption('high');
  await page.getByRole('button', { name: 'Salvează', exact: true }).click();

  const rand = page.getByRole('listitem').filter({ hasText: 'După redesign' });
  await expect(rand.getByText('Ridicată', { exact: true })).toBeVisible();
  await rand.getByRole('checkbox').check();
  await expect(rand.getByRole('checkbox')).toBeChecked();
  await rand.getByRole('button', { name: 'Șterge' }).click();
  await expect(rand).toHaveCount(0);
});
