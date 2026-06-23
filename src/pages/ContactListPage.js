const { expect } = require('@playwright/test');

class ContactListPage {
  constructor(page) {
    this.page = page;
    this.addContactButton = page.locator('#add-contact');
    this.logoutButton = page.locator('#logout');
    this.rows = page.locator('.contactTableBodyRow, #myTable tbody tr');
  }

  async waitForLoaded() {
    await expect(this.addContactButton).toBeVisible();
  }

  async addNewContact() {
    await this.addContactButton.click();
  }

  contactRow(contact) {
    return this.rows.filter({
      hasText: `${contact.firstName} ${contact.lastName}`
    }).first();
  }

  async openContact(contact) {
    await expect(this.contactRow(contact)).toBeVisible();
    await this.contactRow(contact).click();
  }

  async expectContactVisible(contact) {
    await expect(this.contactRow(contact)).toBeVisible();
  }

  async expectContactNotVisible(contact) {
    await expect(this.contactRow(contact)).toHaveCount(0);
  }
}

module.exports = { ContactListPage };
