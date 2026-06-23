const { setWorldConstructor } = require('@cucumber/cucumber');

class CustomWorld {
  constructor({ attach, parameters }) {
    this.attach = attach;
    this.parameters = parameters;
    this.createdContactIds = [];
  }

  setAuthToken(token) {
    this.authToken = token;
  }

  trackContact(contact) {
    const contactId = contact?._id || contact?.id;

    if (contactId && !this.createdContactIds.includes(contactId)) {
      this.createdContactIds.push(contactId);
    }
  }
}

setWorldConstructor(CustomWorld);
