import { test, expect } from '@playwright/test';

test('TC-PRODUCT-01: returns to the product list and opens another product', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByText('Sauce Labs Backpack', { exact: true }).click();
  await expect(page.locator('.inventory_details_name')).toHaveText(
    'Sauce Labs Backpack',
  );

  await page.goBack();
  await expect(page.getByText('Products', { exact: true })).toBeVisible();

  await page.getByText('Sauce Labs Bike Light', { exact: true }).click();
  await expect(page.locator('.inventory_details_name')).toHaveText(
    'Sauce Labs Bike Light',
  );
});
