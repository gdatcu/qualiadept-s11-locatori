import { test, expect, type Page, type Locator } from '@playwright/test';

type Prioritate = 'low' | 'medium' | 'high';
const ETICHETE: Record<Prioritate, string> = {
  low: 'Scăzută', medium: 'Medie', high: 'Ridicată',
};

const randul = (page: Page, nume: string): Locator =>
  page.getByRole('listitem').filter({ hasText: nume });

const adaugaTask = async (
  page: Page, nume: string, prioritate: Prioritate = 'medium',
): Promise<Locator> => {
  await page.getByPlaceholder('validare login').fill(nume);
  await page.getByLabel('Prioritate', { exact: true }).selectOption(prioritate);
  await page.getByRole('button', { name: 'Salvează', exact: true }).click();
  const rand = randul(page, nume);
  await expect(rand).toBeVisible();
  return rand;
};

test.describe('Task Tracker – Marea finală S11 (zero selectoare CSS)', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
    await page.addLocatorHandler(promo, async (buton) => {
      await buton.click();
    });
    await page.goto('/');
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  for (const prioritate of ['low', 'medium', 'high'] as const) {
    test(`creare cu prioritatea ${ETICHETE[prioritate]}`, async ({ page }) => {
      const rand = await adaugaTask(page, `Final ${prioritate}`, prioritate);
      await expect(rand.getByText(ETICHETE[prioritate], { exact: true }))
        .toBeVisible();
      await expect(rand).toHaveAttribute('data-priority', prioritate);
    });
  }

  test('finalizarea unui task nou prin checkbox', async ({ page }) => {
    const rand = await adaugaTask(page, 'De finalizat');
    await rand.getByRole('checkbox').check();
    await expect(rand.getByText('De finalizat')).toHaveClass(/completed/);
  });

  test('ștergerea unui task nou cu ID dinamic', async ({ page }) => {
    const rand = await adaugaTask(page, 'De șters în finală');
    await rand.getByRole('button', { name: 'Șterge' }).click();
    await expect(rand).toHaveCount(0);
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  test('validarea câmpului gol', async ({ page }) => {
    const input = page.getByPlaceholder('validare login');
    await input.fill('x');
    await input.clear();
    await expect(page.getByText('Numele task-ului nu poate fi gol!'))
      .toBeVisible();
  });

  test('butonul revine la „Salvează” după POST', async ({ page }) => {
    await adaugaTask(page, 'Starea butonului');
    const buton = page.getByRole('button', { name: /salvează/i });
    await expect(buton).toHaveText('Salvează');
    await expect(buton).toBeDisabled();
  });
});
