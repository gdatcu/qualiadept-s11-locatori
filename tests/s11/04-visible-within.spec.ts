import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
});

test('within() citește „butonul Șterge, în rândul fugiat”', async ({ page }) => {
  const rand = page.getByRole('listitem').filter({ hasText: 'fugiat' });
  const sterge = page.getByRole('button', { name: 'Șterge' });

  await expect(sterge.within(rand)).toHaveCount(1);
  await expect(rand.getByRole('button', { name: 'Șterge' })).toHaveCount(1);
});

test('visible() ignoră mesajul de eroare ascuns', async ({ page }) => {
  const eroare = page.getByText('Numele task-ului nu poate fi gol!');
  await expect(eroare).toHaveCount(1);
  await expect(eroare.visible()).toHaveCount(0);
});

test('filter({ visible: true }) funcționează și pe 1.52', async ({ page }) => {
  const eroare = page.getByText('Numele task-ului nu poate fi gol!');
  await expect(eroare.filter({ visible: true })).toHaveCount(0);
  await expect(eroare).toBeHidden();
});
