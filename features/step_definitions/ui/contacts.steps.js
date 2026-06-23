const { Then, When } = require('@cucumber/cucumber');
const { buildContact, buildUpdatedContact } = require('../../../src/support/dataFactory');

When('creo un contacto desde la UI', async function () {
  this.uiContact = buildContact();

  await this.contactListPage.addNewContact();
  await this.contactFormPage.fillContact(this.uiContact);
  await this.contactFormPage.submit();
});

Then('el contacto se muestra en la lista', async function () {
  await this.contactListPage.expectContactVisible(this.uiContact);
});

When('abro el detalle del contacto', async function () {
  await this.contactListPage.openContact(this.uiContact);
});

Then('veo la informacion del contacto', async function () {
  await this.contactDetailsPage.expectContactInfo(this.uiContact);
});

When('edito el contacto desde la UI', async function () {
  this.updatedUiContact = buildUpdatedContact(this.uiContact);

  await this.contactDetailsPage.edit();
  await this.contactFormPage.fillContact(this.updatedUiContact);
  await this.contactFormPage.submit();
});

Then('veo la informacion actualizada del contacto', async function () {
  await this.contactDetailsPage.expectContactInfo(this.updatedUiContact);
  this.uiContact = this.updatedUiContact;
});

When('elimino el contacto desde la UI', async function () {
  await this.contactDetailsPage.delete();
});

Then('el contacto no se muestra en la lista', async function () {
  await this.contactListPage.waitForLoaded();
  await this.contactListPage.expectContactNotVisible(this.uiContact);
});
