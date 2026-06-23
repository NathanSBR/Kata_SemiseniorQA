const { expect } = require('@playwright/test');

class ContactFormPage {
  constructor(page) {
    this.page = page;
    this.fields = {
      firstName: page.locator('#firstName'),
      lastName: page.locator('#lastName'),
      birthdate: page.locator('#birthdate'),
      email: page.locator('#email'),
      phone: page.locator('#phone'),
      street1: page.locator('#street1'),
      street2: page.locator('#street2'),
      city: page.locator('#city'),
      stateProvince: page.locator('#stateProvince'),
      postalCode: page.locator('#postalCode'),
      country: page.locator('#country')
    };
    this.submitButton = page.locator('#submit');
    this.cancelButton = page.locator('#cancel');
  }

  async waitForLoaded() {
    await expect(this.fields.firstName).toBeVisible();
    await expect(this.submitButton).toBeVisible();
  }

  async fillContact(contact) {
    await this.waitForLoaded();

    for (const [field, value] of Object.entries(contact)) {
      if (this.fields[field]) {
        await this.fields[field].fill(value);
      }
    }
  }

  async submit() {
    await this.submitButton.click();
  }
}

module.exports = { ContactFormPage };
