const { expect } = require('@playwright/test');

class ContactDetailsPage {
  constructor(page) {
    this.page = page;
    this.editButton = page.locator('#edit-contact');
    this.deleteButton = page.locator('#delete');
    this.returnButton = page.locator('#return');
    this.values = {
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
  }

  async waitForLoaded() {
    await expect(this.editButton).toBeVisible();
  }

  async expectContactInfo(contact) {
    await this.waitForLoaded();

    for (const [field, value] of Object.entries(contact)) {
      if (this.values[field]) {
        await expect(this.values[field]).toHaveText(value);
      }
    }
  }

  async edit() {
    await this.editButton.click();
  }

  async delete() {
    this.page.once('dialog', async (dialog) => {
      await dialog.accept();
    });
    await this.deleteButton.click();
  }

  async returnToList() {
    await this.returnButton.click();
  }
}

module.exports = { ContactDetailsPage };
