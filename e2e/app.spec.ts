import { expect, test } from '@playwright/test';

test('abre la página de inicio', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/home$/);
  await expect(page.locator('app-home ion-title')).toContainText('ION Weather');
});
