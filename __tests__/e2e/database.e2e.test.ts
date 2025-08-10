import { test, expect } from '@playwright/test';

test('User can view dashboard', async ({ page }) => {
  await page.goto('https://example.com/login');
  await page.fill('#email', 'user@example.com');
  await page.fill('#password', 'password123');
  await page.click('text=Login');
  await expect(page).toHaveURL('https://example.com/dashboard');
  await expect(page.locator('text=Welcome')).toBeVisible();
});

// Additional e2e tests...
