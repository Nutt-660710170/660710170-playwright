import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    page.getByRole('button', { name: 'Add to cart' });
    page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Backpack' })
        .getByRole('button', { name: 'Add to cart' })
        .click();
    page.locator('.inventory_item')
        .filter({ hasNot: page.getByRole('button', { name: 'Remove' }) });

    page.locator('.inventory_item').first();
    page.locator('.inventory_item').last();
    page.locator('.inventory_item').nth(2);
});