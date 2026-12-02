import { test, expect } from '@playwright/test';

test('login page loads', async ({ page }) => {
    await page.goto('/'); 
    await expect(page).toHaveTitle('Swag Labs');
});

test('user can log in', async ({ page }) => {
    await page.goto('/'); 
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page).toHaveURL('/inventory.html');
});

test('password fail', async ({ page }) => {
    await page.goto('/'); 
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'blob');
    await page.click('#login-button');
    await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');
});

test('user fail', async ({ page }) => {
    await page.goto('/'); 
    await page.fill('#user-name', '');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page.locator('[data-test="error"]')).toContainText('Username is required');
});

test('locked_out', async ({ page }) => {
    await page.goto('/'); 
    await page.fill('#user-name', 'locked_out_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page.locator('[data-test="error"]')).toContainText('locked out');
});