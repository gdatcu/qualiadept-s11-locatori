import { test, expect } from '@playwright/test';
import { inchidePromoAutomat } from '../helpers/chaos';

test.describe('Task Tracker – harta de accesibilitate', () => {
  test.beforeEach(async ({ page }) => {
    await inchidePromoAutomat(page);
    await page.goto('/');
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  test('antetul se potrivește cu snapshot-ul ARIA', async ({ page }) => {
    await expect(page.getByRole('banner')).toMatchAriaSnapshot(`
      - banner:
        - heading "QA Task Tracker" [level=1]
        - text: API Online
    `);
  });

  test('fiecare checkbox are numele „Finalizat: …”', async ({ page }) => {
    for (const bifa of await page.getByRole('checkbox').all()) {
      await expect(bifa).toHaveAccessibleName(/^Finalizat: /);
    }
  });

  test('golul A11Y-01: câmpul de nume nu are etichetă', async ({ page }) => {
    // Când echipa adaugă eticheta, testul pică: îl actualizăm la getByLabel.
    await expect(page.getByLabel('Numele task-ului')).toHaveCount(0);
  });
});
