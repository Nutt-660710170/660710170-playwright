import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/#/');
  await page.locator('html').click();
  await page.getByText('This is just a demo of').click();
  await page.getByRole('heading', { name: 'todos' }).click();
  await page.getByText('This is just a demo of TodoMVC for testing, not the real TodoMVC app. todosMark').click();
  await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
  await page.getByText('pop').click();
  await page.getByRole('listitem').filter({ hasText: '123' }).getByLabel('Toggle Todo').check();
  await page.getByRole('button', { name: 'Delete' }).click();
  await page.getByText('item leftAll Active Completed').click();
  await page.getByRole('link', { name: 'All' }).click();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByRole('link', { name: 'Completed' }).click();
  await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
  await page.getByText('Double-click to edit a todo Created by Remo H. Jansen Part of TodoMVC').click();
  await page.getByText('👋 Hola! I’m Remo H. Jansen,').click();
});