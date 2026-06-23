const assert = require('node:assert/strict');
const { Then, When } = require('@cucumber/cucumber');
const { buildContact, buildUpdatedContact } = require('../../../src/support/dataFactory');

When('creo un contacto via API', async function () {
  this.contactData = buildContact();
  this.contactResponse = await this.contactsApi.createContact(this.contactData);
  this.contactId = this.contactResponse._id || this.contactResponse.id;
});

When('consulto los contactos via API sin token', async function () {
  this.unauthorizedContactsResponse = await this.apiRequestContext.get('/contacts', {
    headers: {
      Accept: 'application/json'
    }
  });
  this.unauthorizedContactsBody = await this.unauthorizedContactsResponse.text();
});

Then('el contacto queda disponible en la lista via API', async function () {
  const contacts = await this.contactsApi.getContacts();
  const createdContact = contacts.find((contact) => contact._id === this.contactId || contact.id === this.contactId);

  assert.ok(createdContact, 'El contacto creado debe aparecer en la lista');
  assert.equal(createdContact.email, this.contactData.email);
});

When('actualizo el contacto via API', async function () {
  this.updatedContactData = buildUpdatedContact(this.contactData);
  this.updatedContactResponse = await this.contactsApi.updateContact(this.contactId, this.updatedContactData);
});

Then('puedo consultar el contacto actualizado via API', async function () {
  const contact = await this.contactsApi.getContact(this.contactId);

  assert.equal(contact.lastName, this.updatedContactData.lastName);
  assert.equal(contact.phone, this.updatedContactData.phone);
  assert.equal(contact.city, this.updatedContactData.city);
});

When('elimino el contacto via API', async function () {
  await this.contactsApi.deleteContact(this.contactId);
});

Then('el contacto ya no aparece en la lista via API', async function () {
  const contacts = await this.contactsApi.getContacts();
  const deletedContact = contacts.find((contact) => contact._id === this.contactId || contact.id === this.contactId);

  assert.equal(deletedContact, undefined);
});

Then('la API rechaza la consulta por falta de autenticacion', function () {
  assert.equal(this.unauthorizedContactsResponse.status(), 401);
  assert.match(this.unauthorizedContactsBody, /Please authenticate/i);
});
