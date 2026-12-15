import { test, expect } from '@playwright/test';

test('TC-CART-01: adds a product to the cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  const productsToAdd = [
    'Sauce Labs Backpack',
    'Sauce Labs Bike Light',
    'Sauce Labs Bolt T-Shirt',
  ];

  for (const productName of productsToAdd) {
    const product = page
      .locator('.inventory_item')
      .filter({ hasText: productName });

    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  await expect(page.locator('.shopping_cart_badge')).toHaveText('3');

  for (const productName of productsToAdd) {
    const product = page
      .locator('.inventory_item')
      .filter({ hasText: productName });

    await expect(product.getByRole('button', { name: 'Remove' })).toBeVisible();
  }
});
