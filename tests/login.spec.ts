import { test, expect } from '@playwright/test';

test('TC-LOGIN-01: logs in with valid credentials', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Products', { exact: true })).toBeVisible();
});

test('TC-LOGIN-02: shows an error when username and password are empty', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByRole('button', { name: 'Login' }).click();

  const errorMessage = page.getByRole('alert');
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText('Epic sadface: Username is required');
});

test('TC-LOGIN-03: shows an error when only the username is entered', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByRole('button', { name: 'Login' }).click();

  const errorMessage = page.getByRole('alert');
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText('Epic sadface: Password is required');
});
