const { Given, Then, When } = require('@cucumber/cucumber');

Given('que estoy en la pagina de login', async function () {
  await this.loginPage.goto();
});

When('inicio sesion en la UI con el usuario registrado', async function () {
  await this.loginPage.login(this.testUser.email, this.testUser.password);
});

Then('veo la lista de contactos', async function () {
  await this.contactListPage.waitForLoaded();
});
