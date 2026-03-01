import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="error"]').click();
  await page.locator('path').first().click();
  await page.locator('path').nth(1).click();
  await page.locator('[data-test="error-button"]').click();
  await page.locator('[data-test="inventory-item-description"]').first().click();
  await page.getByText('$7.99').click();
});