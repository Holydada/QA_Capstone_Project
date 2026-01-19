import LoginPage from '../pages/LoginPage';

describe('Login Module Tests', () => {
  const loginPage = new LoginPage();
  let loginData;

  before(() => {
    cy.fixture('loginData').then((data) => {
      loginData = data;
    });
  });

  beforeEach(() => {
    loginPage.visit();
  });

  it('TC01 - Valid Login: Should login successfully with valid credentials', () => {
    loginPage.login(loginData.validLogin.username, loginData.validLogin.password);
    cy.wait(3000);
    loginPage.verifyDashboard();
  });

  it('TC02 - Invalid Login: Should show error with invalid username', () => {
    const invalidLogin = loginData.invalidLogins[0];
    loginPage.login(invalidLogin.username, invalidLogin.password);
    cy.wait(2000);
    loginPage.verifyErrorMessage('Invalid credentials');
  });

  it('TC03 - Invalid Login: Should show error with invalid password', () => {
    const invalidLogin = loginData.invalidLogins[1];
    loginPage.login(invalidLogin.username, invalidLogin.password);
    cy.wait(2000);
    loginPage.verifyErrorMessage('Invalid credentials');
  });

  it('TC04 - Field Validation: Should show required error for empty username', () => {
    loginPage.enterPassword(loginData.validLogin.password);
    loginPage.clickLogin();
    cy.wait(1000);
    loginPage.verifyRequiredMessage();
  });

  it('TC05 - Field Validation: Should show required error for empty password', () => {
    loginPage.enterUsername(loginData.validLogin.username);
    loginPage.clickLogin();
    cy.wait(1000);
    loginPage.verifyRequiredMessage();
  });

  it('TC06 - Field Validation: Should show required error for both empty fields', () => {
    loginPage.clickLogin();
    cy.wait(1000);
    loginPage.verifyRequiredMessage();
  });

  // Data-Driven Testing with multiple invalid credentials
  loginData?.invalidLogins?.forEach((login, index) => {
    it(`TC0${7 + index} - DDT: Invalid login test - ${login.description}`, () => {
      if (login.username) loginPage.enterUsername(login.username);
      if (login.password) loginPage.enterPassword(login.password);
      loginPage.clickLogin();
      cy.wait(2000);
      
      if (login.username === '' || login.password === '') {
        loginPage.verifyRequiredMessage();
      } else {
        loginPage.verifyErrorMessage('Invalid credentials');
      }
    });
  });
});
