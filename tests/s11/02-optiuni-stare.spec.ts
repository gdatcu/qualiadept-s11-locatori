import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
});

test('butonul Salvează este găsit după stare', async ({ page }) => {
  const dezactivat = page.getByRole('button', {
    name: 'Salvează', exact: true, disabled: true,
  });
  await expect(dezactivat).toHaveCount(1);

  await page.getByPlaceholder('ex: Testare validare login...').fill('Stare');
  await expect(dezactivat).toHaveCount(0);
});

test('numărul de task-uri bifate crește la fiecare check', async ({ page }) => {
  const bifate = page.getByRole('checkbox', { checked: true });
  await expect(bifate).toHaveCount(0);

  await page.getByRole('checkbox', { name: 'Finalizat: delectus aut autem' })
    .check();
  await page.getByRole('checkbox', { name: 'Finalizat: et porro tempora' })
    .check();
  await expect(bifate).toHaveCount(2);
  await expect(page.getByRole('checkbox', { checked: false })).toHaveCount(3);
});

test('checkbox-ul bifat este cel al task-ului ales', async ({ page }) => {
  const rand = page.getByRole('listitem').filter({ hasText: 'fugiat veniam' });
  await rand.getByRole('checkbox').check();

  const bifat = page.getByRole('checkbox', { checked: true });
  await expect(bifat).toHaveCount(1);
  await expect(bifat).toHaveAccessibleName('Finalizat: fugiat veniam minus');
  await expect(rand.getByText('fugiat veniam minus')).toHaveClass(/completed/);
});
