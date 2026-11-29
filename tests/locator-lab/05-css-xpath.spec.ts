import { test, expect } from '@playwright/test';

test('CSS și XPath funcționează, dar descriu structura', async ({ page }) => {
  await page.goto('/');
  const randuriCss = page.locator('#task-list > li.task-item');
  const randuriXpath = page.locator('xpath=//ul[@id="task-list"]/li');
  const randuriRol = page.getByRole('listitem');

  await expect(randuriCss).toHaveCount(5);
  await expect(randuriXpath).toHaveCount(5);
  await expect(randuriRol).toHaveCount(5);
});
