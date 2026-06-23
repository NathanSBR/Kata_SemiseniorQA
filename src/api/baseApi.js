class BaseApi {
  constructor(apiRequestContext, world) {
    this.request = apiRequestContext;
    this.world = world;
  }

  authHeaders(token = this.world.authToken) {
    return {
      Authorization: `Bearer ${token}`
    };
  }

  async body(response) {
    const text = await response.text();

    if (!text) {
      return {};
    }

    try {
      return JSON.parse(text);
    } catch (error) {
      return { raw: text };
    }
  }

  async expectStatus(response, expectedStatuses) {
    const statuses = Array.isArray(expectedStatuses) ? expectedStatuses : [expectedStatuses];
    const responseBody = await this.body(response);

    if (!statuses.includes(response.status())) {
      throw new Error(
        `Expected status ${statuses.join(', ')}, received ${response.status()}: ${JSON.stringify(responseBody)}`
      );
    }

    return responseBody;
  }
}

module.exports = { BaseApi };
