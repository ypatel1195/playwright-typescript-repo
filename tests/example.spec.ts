import { test, expect } from '@playwright/test';

/**
 * Example Test Suite
 */
test.describe('Example Tests', () => {
  
  test('should load example.com', async ({ page }) => {
    await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html');
    
    // Verify page title
    await expect(page).toHaveTitle(/Example Domain/);
    
    // Verify page content
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText('Example Domain');
  });

  test('should verify page elements', async ({ page }) => {
    await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html');
    
    // Check for link
    const link = page.locator('a');
    await expect(link).toBeVisible();
    await expect(link).toHaveText('More information...');
  });
});
