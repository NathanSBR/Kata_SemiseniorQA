const assert = require('node:assert/strict');
const { Given, Then, When } = require('@cucumber/cucumber');
const { buildUser } = require('../../../src/support/dataFactory');

Given('que tengo datos validos para un usuario nuevo', function () {
  this.testUser = buildUser();
});

Given('existe un usuario registrado via API', async function () {
  this.testUser = buildUser();
  this.userResponse = await this.usersApi.createUser(this.testUser);
});

When('creo el usuario via API', async function () {
  this.userResponse = await this.usersApi.createUser(this.testUser);
});

When('inicio sesion via API con sus credenciales', async function () {
  this.loginResponse = await this.usersApi.login(this.testUser.email, this.testUser.password);
});

Then('la creacion de usuario responde exitosamente', function () {
  assert.ok(this.userResponse.token, 'El servicio debe retornar token');
  assert.equal(this.userResponse.user.email, this.testUser.email);
  assert.equal(this.userResponse.user.firstName, this.testUser.firstName);
});

Then('puedo consultar el perfil del usuario autenticado', async function () {
  const profile = await this.usersApi.getCurrentUser();

  assert.equal(profile.email, this.testUser.email);
  assert.equal(profile.firstName, this.testUser.firstName);
});

Then('recibo un token de autenticacion valido', function () {
  assert.ok(this.loginResponse.token, 'El login debe retornar token');
});

Then('cierro sesion via API correctamente', async function () {
  await this.usersApi.logout();
});
