class LoginPage {
  // Locators
  elements = {
    usernameInput: () => cy.get('input[name="username"]'),
    passwordInput: () => cy.get('input[name="password"]'),
    loginButton: () => cy.get('button[type="submit"]'),
    errorMessage: () => cy.get('.oxd-alert-content-text'),
    requiredMessage: () => cy.get('.oxd-input-field-error-message'),
    dashboardHeader: () => cy.get('.oxd-topbar-header-breadcrumb h6')
  };

  // Actions
  visit() {
    cy.visit('/web/index.php/auth/login');
    cy.wait(2000);
  }

  enterUsername(username) {
    this.elements.usernameInput().clear().type(username);
  }

  enterPassword(password) {
    this.elements.passwordInput().clear().type(password);
  }

  clickLogin() {
    this.elements.loginButton().click();
  }

  login(username, password) {
    if (username) this.enterUsername(username);
    if (password) this.enterPassword(password);
    this.clickLogin();
  }

  verifyErrorMessage(message) {
    this.elements.errorMessage().should('be.visible').and('contain', message);
  }

  verifyRequiredMessage() {
    this.elements.requiredMessage().should('be.visible').and('contain', 'Required');
  }

  verifyDashboard() {
    this.elements.dashboardHeader().should('be.visible').and('contain', 'Dashboard');
  }
}

export default LoginPage;
