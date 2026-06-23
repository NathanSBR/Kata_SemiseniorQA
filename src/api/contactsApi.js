const { BaseApi } = require('./baseApi');

class ContactsApi extends BaseApi {
  async createContact(contact) {
    const response = await this.request.post('/contacts', {
      headers: this.authHeaders(),
      data: contact
    });
    const body = await this.expectStatus(response, 201);

    this.world.trackContact(body);

    return body;
  }

  async getContacts() {
    const response = await this.request.get('/contacts', {
      headers: this.authHeaders()
    });

    return this.expectStatus(response, 200);
  }

  async getContact(contactId) {
    const response = await this.request.get(`/contacts/${contactId}`, {
      headers: this.authHeaders()
    });

    return this.expectStatus(response, 200);
  }

  async updateContact(contactId, contact) {
    const response = await this.request.put(`/contacts/${contactId}`, {
      headers: this.authHeaders(),
      data: contact
    });

    return this.expectStatus(response, 200);
  }

  async patchContact(contactId, contact) {
    const response = await this.request.patch(`/contacts/${contactId}`, {
      headers: this.authHeaders(),
      data: contact
    });

    return this.expectStatus(response, 200);
  }

  async deleteContact(contactId) {
    const response = await this.request.delete(`/contacts/${contactId}`, {
      headers: this.authHeaders()
    });

    return this.expectStatus(response, [200, 204]);
  }
}

module.exports = { ContactsApi };
