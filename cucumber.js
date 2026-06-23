const common = [
  '--require src/support/**/*.js',
  '--require features/step_definitions/**/*.js',
  '--format progress'
];

module.exports = {
  default: [
    'features/**/*.feature',
    ...common,
    '--format json:reports/cucumber-report.json',
    '--format html:reports/cucumber-report.html'
  ].join(' '),
  api: [
    'features/api/**/*.feature',
    '--tags @api',
    ...common,
    '--format json:reports/cucumber-api-report.json',
    '--format html:reports/cucumber-api-report.html'
  ].join(' '),
  ui: [
    'features/ui/**/*.feature',
    '--tags @ui',
    ...common,
    '--format json:reports/cucumber-ui-report.json',
    '--format html:reports/cucumber-ui-report.html'
  ].join(' ')
};
