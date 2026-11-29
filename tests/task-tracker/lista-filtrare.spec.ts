import { test, expect } from '@playwright/test';
import { inchidePromoAutomat } from '../helpers/chaos';

test.describe('Task Tracker – filtrarea listei', () => {
  test.beforeEach(async ({ page }) => {
    await inchidePromoAutomat(page);
    await page.goto('/');
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  test('cele 5 task-uri inițiale, în ordine', async ({ page }) => {
    await expect(page.getByRole('listitem')).toContainText([
      'delectus aut autem',
      'quis ut nam facilis',
      'fugiat veniam minus',
      'et porro tempora',
      'laboriosam mollitia',
    ]);
  });

  test('has / hasNot separă task-urile finalizate', async ({ page }) => {
    const randuri = page.getByRole('listitem');
    const bifat = page.getByRole('checkbox', { checked: true });
    await randuri.filter({ hasText: 'et porro' }).getByRole('checkbox').check();
    await expect(randuri.filter({ has: bifat })).toHaveCount(1);
    await expect(randuri.filter({ hasNot: bifat })).toHaveCount(4);
  });

  test('un task nou, cu ID dinamic, se șterge prin rândul lui', async ({ page }) => {
    await page.getByPlaceholder('validare login').fill('Lab – de șters');
    await page.getByRole('button', { name: 'Salvează', exact: true }).click();

    const rand = page.getByRole('listitem').filter({ hasText: 'Lab – de șters' });
    await expect(rand).toBeVisible();
    await rand.getByRole('button', { name: 'Șterge' }).click();
    await expect(rand).toHaveCount(0);
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  test('L1: un task nou adaugă un checkbox și un buton Șterge', async ({ page }) => {
    await page.getByPlaceholder('validare login').fill('Lab – L1');
    await page.getByRole('button', { name: 'Salvează', exact: true }).click();

    await expect(page.getByRole('button', { name: 'Șterge' })).toHaveCount(6);
    await expect(page.getByRole('checkbox')).toHaveCount(6);
    const rand = page.getByRole('listitem').filter({ hasText: 'Lab – L1' });
    await expect(rand.getByRole('button', { name: 'Șterge' })).toBeEnabled();
  });

  test('L2: ștergerea unui task anume, fără ambiguitate', async ({ page }) => {
    const rand = page.getByRole('listitem').filter({ hasText: 'et porro tempora' });
    await rand.getByRole('button', { name: 'Șterge' }).click();
    await expect(rand).toHaveCount(0);
    await expect(page.getByRole('listitem')).toHaveCount(4);
  });
});
