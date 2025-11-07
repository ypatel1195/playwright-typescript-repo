import { test, expect } from '@playwright/test';
import { LoginPage } from '../pom/LoginPage';
import { EMAIL, PASSWORD } from '../utils/config';

test.describe('Successful Login Test', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should successfully login with valid credentials', async ({ page }) => {
    // Login using environment variables from .env file
    await loginPage.login(EMAIL, PASSWORD);
    
    // Wait for navigation after successful login
    await page.waitForTimeout(2000);
    
    
    // Verify that login elements are no longer visible (we've moved to a different page)
    await expect(loginPage.emailField).not.toBeVisible();
  });
});
