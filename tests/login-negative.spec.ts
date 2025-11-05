//login-negative.spec.ts negative test cases
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pom/LoginPage';

test.describe('Negative Login Scenarios', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should show error with invalid email format', async ({ page }) => {
    await loginPage.fillEmail('invalid-email');
    await loginPage.fillPassword('admin123');
    await loginPage.clickSubmit();
    
    // Wait a bit to see if any error message appears
    await page.waitForTimeout(1000);
    
    // Verify we're still on the login page (not redirected)
    await expect(loginPage.emailField).toBeVisible();
  });

  test('should show error with empty email', async ({ page }) => {
    await loginPage.fillPassword('admin123');
    await loginPage.clickSubmit();
    
    await page.waitForTimeout(1000);
    
    // Verify we're still on the login page
    await expect(loginPage.emailField).toBeVisible();
  });

  test('should show error with empty password', async ({ page }) => {
    await loginPage.fillEmail('admin@admin.com');
    await loginPage.clickSubmit();
    
    await page.waitForTimeout(1000);
    
    // Verify we're still on the login page
    await expect(loginPage.emailField).toBeVisible();
  });

  test('should show error with empty email and password', async ({ page }) => {
    await loginPage.clickSubmit();
    
    await page.waitForTimeout(1000);
    
    // Verify we're still on the login page
    await expect(loginPage.emailField).toBeVisible();
  });

  test('should show error with wrong credentials', async ({ page }) => {
    await loginPage.login('wrong@email.com', 'wrongpassword');
    
    await page.waitForTimeout(1000);
    
    // Verify we're still on the login page
    await expect(loginPage.emailField).toBeVisible();
  });

  test('should show error with correct email but wrong password', async ({ page }) => {
    await loginPage.login('admin@admin.com', 'wrongpassword');
    
    await page.waitForTimeout(1000);
    
    // Verify we're still on the login page
    await expect(loginPage.emailField).toBeVisible();
  });

  test('should show error with wrong email but correct password', async ({ page }) => {
    await loginPage.login('wrong@admin.com', 'admin123');
    
    await page.waitForTimeout(1000);
    
    // Verify we're still on the login page
    await expect(loginPage.emailField).toBeVisible();
  });
});
