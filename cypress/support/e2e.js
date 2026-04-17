import './commands';
import 'cypress-mochawesome-reporter/register';

Cypress.on('uncaught:exception', (error) => {
  const ignoredMagentoErrors = [
    'Unable to process binding "blockLoader',
    "Cannot read properties of undefined (reading 'clone')",
  ];

  return !ignoredMagentoErrors.some((message) => error.message.includes(message));
});
