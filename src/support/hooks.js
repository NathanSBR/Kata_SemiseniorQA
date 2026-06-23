const { After, Before, AfterStep, Status, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium, firefox, request, webkit } = require('playwright');
const { env } = require('../config/env');
const { UsersApi } = require('../api/usersApi');
const { ContactsApi } = require('../api/contactsApi');
const { LoginPage } = require('../pages/LoginPage');
const { ContactListPage } = require('../pages/ContactListPage');
const { ContactFormPage } = require('../pages/ContactFormPage');
const { ContactDetailsPage } = require('../pages/ContactDetailsPage');

const browsers = { chromium, firefox, webkit };

setDefaultTimeout(env.defaultTimeout);

Before(async function (scenario) {
  this.scenarioName = scenario.pickle.name;
  this.apiRequestContext = await request.newContext({
    baseURL: env.apiBaseUrl,
    extraHTTPHeaders: {
      Accept: 'application/json'
    }
  });
  this.usersApi = new UsersApi(this.apiRequestContext, this);
  this.contactsApi = new ContactsApi(this.apiRequestContext, this);

  const isUiScenario = scenario.pickle.tags.some((tag) => tag.name === '@ui');

  if (isUiScenario) {
    const launcher = browsers[env.browser] || chromium;
    this.browser = await launcher.launch({ headless: env.headless });
    this.browserContext = await this.browser.newContext({ baseURL: env.baseUrl });
    this.page = await this.browserContext.newPage();
    this.loginPage = new LoginPage(this.page);
    this.contactListPage = new ContactListPage(this.page);
    this.contactFormPage = new ContactFormPage(this.page);
    this.contactDetailsPage = new ContactDetailsPage(this.page);
  }
});

AfterStep(async function ({ result }) {
  if (result.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    await this.attach(screenshot, 'image/png');
  }
});

After(async function () {
  if (this.contactsApi && this.authToken) {
    for (const contactId of this.createdContactIds) {
      try {
        await this.contactsApi.deleteContact(contactId);
      } catch (error) {
        // The scenario may have already deleted the contact as part of the assertion.
      }
    }
  }

  if (this.usersApi && this.authToken) {
    try {
      await this.usersApi.deleteCurrentUser();
    } catch (error) {
      // Cleanup must not hide the real test result.
    }
  }

  if (this.browserContext) {
    await this.browserContext.close();
  }

  if (this.browser) {
    await this.browser.close();
  }

  if (this.apiRequestContext) {
    await this.apiRequestContext.dispose();
  }
});
