import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
});

test('ștergerea task-urilor finalizate', async ({ page }) => {
  const randuri = page.getByRole('listitem');
  const bifat = page.getByRole('checkbox', { checked: true });
  await randuri.filter({ hasText: 'delectus' }).getByRole('checkbox').check();
  await randuri.filter({ hasText: 'fugiat' }).getByRole('checkbox').check();

  const finalizate = randuri.filter({ has: bifat });
  await expect(finalizate).toHaveCount(2);
  await finalizate.first().getByRole('button', { name: 'Șterge' }).click();
  await expect(finalizate).toHaveCount(1);
  await finalizate.first().getByRole('button', { name: 'Șterge' }).click();
  await expect(finalizate).toHaveCount(0);

  await expect(randuri).toHaveCount(3);
  await expect(page.getByRole('checkbox', { checked: false })).toHaveCount(3);
});

test('două filtre: raportul cu prioritate ridicată', async ({ page }) => {
  const input = page.getByPlaceholder('validare login');
  const prioritate = page.getByLabel('Prioritate', { exact: true });
  const salveaza = page.getByRole('button', { name: 'Salvează', exact: true });

  await input.fill('Raport zilnic');
  await prioritate.selectOption('high');
  await salveaza.click();
  await expect(page.getByRole('listitem')).toHaveCount(6);

  await input.fill('Raport lunar');
  await salveaza.click();
  await expect(page.getByRole('listitem')).toHaveCount(7);

  const urgent = page.getByRole('listitem')
    .filter({ hasText: 'Raport' })
    .filter({ hasText: 'Ridicată' });
  await expect(urgent).toHaveCount(1);
  await expect(urgent).toContainText('Raport zilnic');
});

test('un task finalizat lasă 4 rânduri active', async ({ page }) => {
  await page.getByLabel('Finalizat: et porro tempora').check();
  const active = page.getByRole('listitem')
    .filter({ hasNot: page.getByRole('checkbox', { checked: true }) });
  await expect(active).toHaveCount(4);
});
