import { test, expect } from '@playwright/test';
import { LoginPage } from '../pom/LoginPage';
import { readCsvFile, LoginCredentials } from '../utils/csv-reader';

// Read credentials from CSV file
const credentials: LoginCredentials[] = readCsvFile('data/login-credentials.csv');

test.describe('Login Tests with CSV Data', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  // Test each credential set from CSV
  for (const credential of credentials) {
    const { email, password } = credential;
    
    test(`should login with email: ${email} and password from CSV`, async ({ page }) => {
      // Use variables from CSV file
      await loginPage.login(email, password);
      
      // Wait for navigation after login
      await page.waitForTimeout(2000);
      
      // Verify we're redirected away from the login page (successful login)
      const currentUrl = page.url();
      expect(currentUrl).not.toBe(loginPage.url);
      
      // Verify that login elements are no longer visible
      await expect(loginPage.emailField).not.toBeVisible();
    });
  }

  // Alternative: Access credentials directly as variables
  test('should login using CSV variables directly', async ({ page }) => {
    // Get first credential from CSV
    const email = credentials[0].email;
    const password = credentials[0].password;
    
    // Use the variables
    await loginPage.login(email, password);
    
    await page.waitForTimeout(2000);
    
    const currentUrl = page.url();
    expect(currentUrl).not.toBe(loginPage.url);
    await expect(loginPage.emailField).not.toBeVisible();
  });
});
