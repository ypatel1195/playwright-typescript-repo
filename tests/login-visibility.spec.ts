//login-visibility.spec.ts visibility test cases
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pom/LoginPage';

test.describe('Login Page Visibility Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should verify email field is visible', async ({ page }) => {
    await expect(loginPage.emailField).toBeVisible();
  });

  test('should verify password field is visible', async ({ page }) => {
    await expect(loginPage.passwordField).toBeVisible();
  });

  test('should verify submit button is visible', async ({ page }) => {
    await expect(loginPage.submitButton).toBeVisible();
  });

  test('should verify all login page elements are visible', async ({ page }) => {
    // Verify email field is visible
    await expect(loginPage.emailField).toBeVisible();
    
    // Verify password field is visible
    await expect(loginPage.passwordField).toBeVisible();
    
    // Verify submit button is visible
    await expect(loginPage.submitButton).toBeVisible();
  });
});
