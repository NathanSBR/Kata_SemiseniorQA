const { BaseApi } = require('./baseApi');

class UsersApi extends BaseApi {
  async createUser(user) {
    const response = await this.request.post('/users', { data: user });
    const body = await this.expectStatus(response, 201);

    this.world.testUser = user;
    this.world.createdUser = body.user;
    this.world.setAuthToken(body.token);

    return body;
  }

  async login(email, password) {
    const response = await this.request.post('/users/login', {
      data: { email, password }
    });
    const body = await this.expectStatus(response, 200);

    this.world.setAuthToken(body.token);

    return body;
  }

  async getCurrentUser() {
    const response = await this.request.get('/users/me', {
      headers: this.authHeaders()
    });

    return this.expectStatus(response, 200);
  }

  async updateCurrentUser(userData) {
    const response = await this.request.patch('/users/me', {
      headers: this.authHeaders(),
      data: userData
    });

    return this.expectStatus(response, 200);
  }

  async logout() {
    const response = await this.request.post('/users/logout', {
      headers: this.authHeaders()
    });

    return this.expectStatus(response, [200, 204]);
  }

  async deleteCurrentUser() {
    const response = await this.request.delete('/users/me', {
      headers: this.authHeaders()
    });

    return this.expectStatus(response, [200, 204]);
  }
}

module.exports = { UsersApi };
