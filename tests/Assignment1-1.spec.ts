import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="title"]').click();
  await page.locator('[data-test="inventory-container"]').click();
  await page.locator('[data-test="inventory-item-description"]').first().click();
  await page.locator('[data-test="inventory-item-description"]').nth(1).click();
  await page.locator('[data-test="inventory-item-description"]').nth(2).click();
  await page.locator('[data-test="inventory-item-description"]').nth(3).click();
  await page.locator('[data-test="inventory-item-description"]').nth(4).click();
  await page.locator('[data-test="inventory-item-description"]').nth(5).click();
});