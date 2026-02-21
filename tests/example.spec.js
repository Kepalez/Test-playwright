// @ts-check
import { test, expect } from '@playwright/test';

test('Correct login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="inventory-list"]')).toBeVisible();
});

test('Incorrect login: Empty fields', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('div').filter({ hasText: /^Epic sadface: Username is required$/ })).toBeVisible();
});

test('Incorrect login: Incorrect password', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('incorrect_password');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('div').filter({ hasText: /^Epic sadface: Username and password do not match any user in this service$/ })).toBeVisible();
});

test('Incorrect login: Incorrect username', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('incorrect_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('div').filter({ hasText: /^Epic sadface: Username and password do not match any user in this service$/ })).toBeVisible();
});