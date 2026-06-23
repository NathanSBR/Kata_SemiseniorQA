const { expect } = require('@playwright/test');
const { env } = require('../config/env');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.submitButton = page.locator('#submit');
    this.signUpButton = page.locator('#signup');
  }

  async goto() {
    await this.page.goto(env.baseUrl);
    await expect(this.submitButton).toBeVisible();
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async goToSignUp() {
    await this.signUpButton.click();
  }
}

module.exports = { LoginPage };
