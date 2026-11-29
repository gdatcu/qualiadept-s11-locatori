// Modulul 11 – Filosofia Localizatorilor (refactorizare din selectoare fragile)
// Completează TODO-urile 1–10. Șterge toate comentariile TODO înainte de Submit!
import { test, expect } from '@playwright/test';

// TODO 2: grupează toate testele într-un test.describe cu un titlu descriptiv.

// TODO 3: mută setup-ul într-un test.beforeEach care:
//   - înregistrează page.addLocatorHandler pentru butonul de închidere promo;
//   - navighează relativ cu await page.goto('/');
//   - așteaptă determinist cele 5 rânduri inițiale cu getByRole('listitem').

test('test', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(1000); // TODO 10: elimină hard wait-ul

  // TODO 4 + 5: getByPlaceholder, getByLabel / combobox și getByRole('button').
  await page.locator('//input[@id="task-name"]').fill('Audit locatori semantici');
  await page.locator('#task-priority').selectOption('high');
  await page.locator('.input-group button').click();

  // TODO 6: rândul nou cu getByRole('listitem').filter({ hasText: ... }),
  //         fără .locator('.task-item') și fără .nth().
  const randNou = page.locator('.task-item').nth(5);
  await expect(randNou).toBeVisible();
});

// TODO 7: un test de finalizare cu getByRole('checkbox')
//         (direct cu { name } sau prin chaining pe rândul filtrat).
// TODO 8: un test care creează un task nou (cu ID dinamic Date.now())
//         și îl șterge prin chaining: rândul filtrat +
//         .getByRole('button', { name: 'Șterge' }).click().
// TODO 9: minimum 3 teste izolate, cu titluri descriptive (minimum 8 caractere).
