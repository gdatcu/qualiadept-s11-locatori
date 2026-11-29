import { test, expect } from '@playwright/test';
import { inchidePromoAutomat } from '../helpers/chaos';

test.describe('Task Tracker – roluri și nume accesibile', { tag: '@smoke' }, () => {
  test.beforeEach(async ({ page }) => {
    await inchidePromoAutomat(page);
    await page.goto('/');
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  test('structura paginii: banner, main, titluri, listă', async ({ page }) => {
    await expect(page.getByRole('banner')).toBeVisible();
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 }))
      .toHaveText('QA Task Tracker');
    await expect(page.getByRole('heading', { level: 2 })).toHaveCount(2);
    await expect(page.getByRole('list')).toHaveCount(1);
  });

  test('controalele formularului au rolul și numele corecte', async ({ page }) => {
    await expect(page.getByRole('combobox', { name: 'Prioritate' }))
      .toHaveValue('medium');
    await expect(page.getByRole('button', { name: 'Salvează', exact: true }))
      .toBeDisabled();
    await expect(page.getByTestId('input-task-name')).toHaveRole('textbox');
  });

  test('fiecare rând are un checkbox și un buton Șterge', async ({ page }) => {
    await expect(page.getByRole('checkbox')).toHaveCount(5);
    await expect(page.getByRole('button', { name: 'Șterge' })).toHaveCount(5);
  });
});
