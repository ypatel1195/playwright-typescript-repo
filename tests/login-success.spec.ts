//login-success.spec.ts positive test cases
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pom/LoginPage';

test.describe('Successful Login Test', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should successfully login with valid credentials', async ({ page }) => {
    // Login with admin@admin.com and admin123
    await loginPage.login('admin@admin.com', 'admin123');
    
    // Wait for navigation after successful login
    await page.waitForTimeout(2000);
    
    // Verify we're redirected away from the login page
    const currentUrl = page.url();
    expect(currentUrl).not.toBe(loginPage.url);
    
    // Verify that login elements are no longer visible (we've moved to a different page)
    await expect(loginPage.emailField).not.toBeVisible();
  });
});
