const fs = require('fs');
const path = require('path');
const { defineConfig } = require('cypress');

const generatedUsersFile = path.join(__dirname, 'cypress', 'fixtures', 'generated-users.json');
const maxGeneratedUsers = 3;

const readGeneratedUsers = () => {
  if (!fs.existsSync(generatedUsersFile)) {
    return [];
  }

  return JSON.parse(fs.readFileSync(generatedUsersFile, 'utf8'));
};

const writeGeneratedUsers = (users) => {
  fs.writeFileSync(generatedUsersFile, JSON.stringify(users, null, 2));
};

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://magento2-demo.magebit.com',
    specPattern: ['cypress/e2e/**/*.cy.js', 'cypress/api/**/*.cy.js'],
    supportFile: 'cypress/support/e2e.js',
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);

      on('task', {
        saveRegisteredUser(user) {
          const users = readGeneratedUsers();
          const updatedUsers = [
            {
              ...user,
              createdAt: new Date().toISOString(),
            },
            ...users.filter((storedUser) => storedUser.email !== user.email),
          ].slice(0, maxGeneratedUsers);

          writeGeneratedUsers(updatedUsers);

          return updatedUsers[0];
        },

        getLastRegisteredUser() {
          const [lastUser] = readGeneratedUsers();

          return lastUser || null;
        },
      });

      return config;
    },
  },
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    charts: true,
    reportDir: 'cypress/reports/html',
    reportFilename: 'index',
    overwrite: true,
    html: true,
    json: true,
    reportPageTitle: 'Relatorio de Execucao - Magento Demo',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
  },
  video: true,
  screenshotOnRunFailure: true,
  viewportWidth: 1366,
  viewportHeight: 768,
  defaultCommandTimeout: 10000,
  requestTimeout: 10000,
  responseTimeout: 30000,
});
