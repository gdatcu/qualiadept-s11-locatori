import { test, expect, type Page } from '@playwright/test';

const login = async (page: Page, utilizator: string): Promise<void> => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(utilizator);
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
};

test.describe('SauceDemo – locatori orientați spre utilizator', () => {
  test('utilizatorul blocat primește un mesaj de eroare', async ({ page }) => {
    await login(page, 'locked_out_user');
    await expect(page.getByText(/locked out/)).toBeVisible();
  });

  test('produsul se adaugă în coș din cardul lui', async ({ page }) => {
    await login(page, 'standard_user');
    const produs = page.getByTestId('inventory-item')
      .filter({ hasText: 'Sauce Labs Backpack' });
    await produs.getByRole('button', { name: 'Add to cart' }).click();

    await expect(produs.getByRole('button', { name: 'Remove' })).toBeVisible();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  });

  test('sortarea după preț, aleasă după eticheta opțiunii', async ({ page }) => {
    await login(page, 'standard_user');
    await page.getByTestId('product-sort-container')
      .selectOption({ label: 'Price (low to high)' });
    // Ordinea ESTE cerința: primul produs trebuie să fie cel mai ieftin
    await expect(page.getByTestId('inventory-item').first()).toContainText('$7.99');
  });
});

test('L4: două produse adăugate din cardurile lor', async ({ page }) => {
  await login(page, 'standard_user');
  for (const nume of ['Sauce Labs Backpack', 'Sauce Labs Bike Light']) {
    await page.getByTestId('inventory-item').filter({ hasText: nume })
      .getByRole('button', { name: 'Add to cart' }).click();
  }
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
});
