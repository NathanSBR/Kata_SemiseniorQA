require('dotenv').config();

const parseBoolean = (value, defaultValue) => {
  if (value === undefined) {
    return defaultValue;
  }

  return String(value).toLowerCase() === 'true';
};

const env = {
  baseUrl: process.env.BASE_URL || 'https://thinking-tester-contact-list.herokuapp.com',
  apiBaseUrl: process.env.API_BASE_URL || process.env.BASE_URL || 'https://thinking-tester-contact-list.herokuapp.com',
  headless: parseBoolean(process.env.HEADLESS, true),
  browser: process.env.BROWSER || 'chromium',
  defaultTimeout: Number(process.env.DEFAULT_TIMEOUT || 30_000)
};

module.exports = { env };
