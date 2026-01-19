// Import commands
import './commands';
import 'cypress-mochawesome-reporter/register';

// Global hooks
beforeEach(() => {
  cy.log('Starting test execution');
});

afterEach(function() {
  if (this.currentTest.state === 'failed') {
    cy.screenshot(`${this.currentTest.title} - Failed`);
  }
});
