import { test, expect } from '@playwright/test';
import { inchidePromoAutomat } from '../helpers/chaos';

// Pică intenționat: locatorul butonului găsește 5 elemente.
test('ștergerea unui task cu un locator ambiguu', async ({ page }) => {
  await inchidePromoAutomat(page);
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
  await page.getByRole('button', { name: 'Șterge' }).click();
  await expect(page.getByRole('listitem')).toHaveCount(4);
});
