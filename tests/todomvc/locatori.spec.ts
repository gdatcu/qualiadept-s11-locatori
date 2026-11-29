import { test, expect, type Page } from '@playwright/test';

const adauga = async (page: Page, texte: string[]): Promise<void> => {
  const input = page.getByPlaceholder('What needs to be done?');
  for (const text of texte) {
    await input.fill(text);
    await input.press('Enter');
  }
};

test.beforeEach(async ({ page }) => {
  await page.goto('./');          // baseURL: https://demo.playwright.dev/todomvc/
  await adauga(page, ['Cumpără lapte', 'Plătește factura']);
});

test.describe('TodoMVC – locatori semantici', () => {
  test('un todo se bifează prin checkbox-ul din rândul lui', async ({ page }) => {
    const rand = page.getByTestId('todo-item')
      .filter({ hasText: 'Plătește factura' });
    await rand.getByRole('checkbox', { name: 'Toggle Todo' }).check();
    await expect(rand).toHaveClass(/completed/);
    await expect(page.getByTestId('todo-count')).toContainText('1');
  });

  test('filtrul Active ascunde todo-urile finalizate', async ({ page }) => {
    await page.getByTestId('todo-item').filter({ hasText: 'Cumpără lapte' })
      .getByRole('checkbox', { name: 'Toggle Todo' }).check();
    await page.getByRole('link', { name: 'Active' }).click();
    await expect(page.getByTestId('todo-item')).toHaveText(['Plătește factura']);
  });

  test('Clear completed șterge doar ce este bifat', async ({ page }) => {
    await page.getByLabel('Mark all as complete').check();
    await page.getByRole('button', { name: 'Clear completed' }).click();
    await expect(page.getByTestId('todo-item')).toHaveCount(0);
  });

  test('getByRole("listitem") găsește și filtrele din subsol', async ({ page }) => {
    await expect(page.getByTestId('todo-item')).toHaveCount(2);
    await expect(page.getByRole('listitem')).toHaveCount(5); // 2 todo + 3 filtre
  });
});

test('L3: editarea unui todo prin câmpul din rândul lui', async ({ page }) => {
  const rand = page.getByTestId('todo-item').filter({ hasText: 'Cumpără lapte' });
  await rand.dblclick();
  const editor = rand.getByRole('textbox', { name: 'Edit' });
  await editor.fill('Cumpără pâine');
  await editor.press('Enter');
  await expect(page.getByTestId('todo-item'))
    .toHaveText(['Cumpără pâine', 'Plătește factura']);
});
