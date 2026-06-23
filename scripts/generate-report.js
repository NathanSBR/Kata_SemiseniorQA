const fs = require('node:fs');
const path = require('node:path');
const reporter = require('multiple-cucumber-html-reporter');

const reportsDir = path.resolve(__dirname, '..', 'reports');
const jsonFiles = fs
  .readdirSync(reportsDir)
  .filter((file) => file.endsWith('.json'))
  .map((file) => path.join(reportsDir, file));

if (jsonFiles.length === 0) {
  throw new Error('No hay archivos JSON de Cucumber en reports/. Ejecuta primero npm run test:api, test:ui o test:all.');
}

reporter.generate({
  jsonDir: reportsDir,
  reportPath: path.join(reportsDir, 'html'),
  displayDuration: true,
  pageTitle: 'Contact List App - Automation Report',
  reportName: 'Contact List App - Playwright + Cucumber',
  metadata: {
    browser: {
      name: process.env.BROWSER || 'chromium',
      version: 'latest'
    },
    device: 'Local machine',
    platform: {
      name: process.platform,
      version: process.version
    }
  },
  customData: {
    title: 'Execution',
    data: [
      { label: 'Project', value: 'Kata Semisenior QA JSBR' },
      { label: 'Base URL', value: process.env.BASE_URL || 'https://thinking-tester-contact-list.herokuapp.com' },
      { label: 'JSON reports', value: jsonFiles.map((file) => path.basename(file)).join(', ') }
    ]
  }
});

console.log(`Reporte generado en ${path.join(reportsDir, 'html', 'index.html')}`);
