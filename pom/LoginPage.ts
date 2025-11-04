import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailField: Locator;
  readonly passwordField: Locator;
  readonly submitButton: Locator;
  readonly url: string = 'https://qa-practice.razvanvancea.ro/auth_ecommerce.html';

  constructor(page: Page) {
    this.page = page;
    this.emailField = page.getByRole('textbox', { name: 'Email' });
    this.passwordField = page.getByRole('textbox', { name: 'Password' });
    this.submitButton = page.getByRole('button', { name: 'Submit' });
  }

  async goto() {
    await this.page.goto(this.url);
  }

  async fillEmail(email: string) {
    await this.emailField.fill(email);
  }

  async fillPassword(password: string) {
    await this.passwordField.fill(password);
  }

  async clickSubmit() {
    await this.submitButton.click();
  }

  async login(email: string, password: string) {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickSubmit();
  }

  async isEmailFieldVisible(): Promise<boolean> {
    return await this.emailField.isVisible();
  }

  async isPasswordFieldVisible(): Promise<boolean> {
    return await this.passwordField.isVisible();
  }

  async isSubmitButtonVisible(): Promise<boolean> {
    return await this.submitButton.isVisible();
  }
}
