import { test, expect } from '@playwright/test';

test('TC-CHK-01 to TC-CHK-03: completes checkout in one flow', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Products', { exact: true })).toBeVisible();

  const backpack = page.locator('.inventory_item').filter({
    hasText: 'Sauce Labs Backpack',
  });
  await backpack.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  await page.getByRole('button', { name: /Cart/ }).click();
  await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await expect(page.getByText('Checkout: Your Information', { exact: true })).toBeVisible();

  await expect(page.getByPlaceholder('First Name')).toBeVisible();
  await expect(page.getByPlaceholder('Last Name')).toBeVisible();
  await expect(page.getByPlaceholder('Zip/Postal Code')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();

  await page.getByPlaceholder('First Name').fill('Ahmad');
  await page.getByPlaceholder('Last Name').fill('Adhar');
  await page.getByPlaceholder('Zip/Postal Code').fill('81100');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Checkout: Overview', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page.getByText('Checkout: Complete!', { exact: true })).toBeVisible();
  await expect(page.getByText('Thank you for your order!')).toBeVisible();
});
