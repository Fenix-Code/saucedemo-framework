import { test, expect } from '@playwright/test';

test('add backpack to cart', async ({ page }) =>{
    await page.goto('/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
});