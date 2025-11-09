import { test, expect } from '@playwright/test';
import { LoginPage } from '../pom/LoginPage';
import dotenv from 'dotenv';
import path from 'path';


const envPath = path.resolve(__dirname, '../.env');
dotenv.config({ path: envPath });

const EMAIL = process.env.EMAIL as string;
const PASSWORD = process.env.PASSWORD as string;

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
