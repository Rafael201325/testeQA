import BasePage from './BasePage';

class LoginPage extends BasePage {
  constructor() {
    super();

    this.selectors = {
      ...this.selectors,
      form: '#login-form',
      emailInput: '#email',
      passwordInput: '#pass',
      submitButton: '#send2',
      createAccountButton: '.block-new-customer .action.create',
      forgotPasswordLink: '.action.remind',
      customerMenu: '.customer-welcome',
      accountContent: '.account',
    };
  }

  visitLogin() {
    this.visit('/customer/account/login/');
    this.assertLoginFormIsVisible();
  }

  fillEmail(email) {
    cy.get(this.selectors.emailInput).clear().type(email);
  }

  fillPassword(password) {
    cy.get(this.selectors.passwordInput).clear().type(password, { log: false });
  }

  submit() {
    cy.get(this.selectors.submitButton).click();
    this.waitForPageReady();
  }

  login(email, password) {
    this.fillEmail(email);
    this.fillPassword(password);
    this.submit();
  }

  goToCreateAccount() {
    cy.get(this.selectors.createAccountButton).click();
    this.waitForPath('/customer/account/create');
  }

  assertLoginFormIsVisible() {
    cy.get(this.selectors.form).should('be.visible');
  }

  assertInvalidLoginMessage() {
    const expectedMessages = [
      'The account sign-in was incorrect',
      'Incorrect CAPTCHA',
    ];

    this.getGlobalMessage().should(($message) => {
      const messageText = $message.text();
      const hasExpectedMessage = expectedMessages.some((expectedMessage) => messageText.includes(expectedMessage));

      expect(hasExpectedMessage, `mensagem exibida: ${messageText.trim()}`).to.eq(true);
    });
    this.assertLoginFormIsVisible();
  }

  assertCustomerIsLoggedIn() {
    cy.location('pathname').should('include', '/customer/account');
    this.getPageTitle().should('contain.text', 'My Account');
  }
}

export default new LoginPage();
