import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
});

test('lista conține cele 5 task-uri inițiale, în ordine', async ({ page }) => {
  await expect(page.getByRole('listitem')).toContainText([
    'delectus aut autem',
    'quis ut nam facilis et officia qui',
    'fugiat veniam minus',
    'et porro tempora',
    'laboriosam mollitia et enim quasi adipisci quia provident illum',
  ]);
});

test('fiecare rând are un checkbox nebifat și un buton Șterge', async ({ page }) => {
  const randuri = page.getByRole('listitem');
  await expect(randuri).toHaveCount(5);
  for (const rand of await randuri.all()) {
    await expect(rand.getByRole('checkbox')).not.toBeChecked();
    await expect(rand.getByRole('button', { name: 'Șterge' })).toBeEnabled();
  }
});

test('după ștergere rămân 4 task-uri, în aceeași ordine', async ({ page }) => {
  const randuri = page.getByRole('listitem');
  await randuri.filter({ hasText: 'fugiat veniam minus' })
    .getByRole('button', { name: 'Șterge' }).click();

  await expect(randuri).toContainText([
    'delectus aut autem',
    'quis ut nam facilis',
    'et porro tempora',
    'laboriosam mollitia',
  ]);
  await expect(randuri).toHaveCount(4);
});
