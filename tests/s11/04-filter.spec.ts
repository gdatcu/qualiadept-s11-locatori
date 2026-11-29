import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
});

test('hasNotText: singurul task fără prioritatea Medie', async ({ page }) => {
  await page.getByPlaceholder('validare login').fill('Task urgent');
  await page.getByLabel('Prioritate', { exact: true }).selectOption('high');
  await page.getByRole('button', { name: 'Salvează', exact: true }).click();

  const altePrioritati = page.getByRole('listitem')
    .filter({ hasNotText: 'Medie' });
  await expect(altePrioritati).toHaveCount(1);
  await expect(altePrioritati).toContainText('Task urgent');
});

test('has și hasNot împart lista în finalizate și active', async ({ page }) => {
  const bifat = page.getByRole('checkbox', { checked: true });
  const randuri = page.getByRole('listitem');

  await randuri.filter({ hasText: 'delectus' }).getByRole('checkbox').check();
  await randuri.filter({ hasText: 'fugiat' }).getByRole('checkbox').check();

  await expect(randuri.filter({ has: bifat })).toHaveCount(2);
  await expect(randuri.filter({ hasNot: bifat })).toHaveCount(3);
});

test('rândul găsit după titlul exact, cu has', async ({ page }) => {
  const titlu = page.getByText('et porro tempora', { exact: true });
  const rand = page.getByRole('listitem').filter({ has: titlu });
  await expect(rand).toHaveCount(1);
  await expect(rand.getByRole('checkbox')).toHaveAccessibleName(
    'Finalizat: et porro tempora',
  );
});
