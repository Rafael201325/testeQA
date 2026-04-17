import BasePage from './BasePage';

class RegisterPage extends BasePage {
  constructor() {
    super();

    this.selectors = {
      ...this.selectors,
      form: '#form-validate.form-create-account',
      firstNameInput: '#firstname',
      lastNameInput: '#lastname',
      newsletterCheckbox: '#is_subscribed',
      emailInput: '#email_address',
      passwordInput: '#password',
      passwordConfirmationInput: '#password-confirmation',
      passwordStrengthLabel: '#password-strength-meter-label',
      submitButton: '#form-validate button[type="submit"][title="Create an Account"]',
    };
  }

  visitCreateAccount() {
    this.visit('/customer/account/create/');
    this.assertCreateAccountFormIsVisible();
  }

  fillPersonalInformation(firstName, lastName) {
    cy.get(this.selectors.firstNameInput).clear().type(firstName);
    cy.get(this.selectors.lastNameInput).clear().type(lastName);
  }

  fillSignInInformation(email, password) {
    cy.get(this.selectors.emailInput).clear().type(email);
    cy.get(this.selectors.passwordInput).clear().type(password);
    cy.get(this.selectors.passwordConfirmationInput).clear().type(password);
  }

  subscribeToNewsletter() {
    cy.get(this.selectors.newsletterCheckbox).check();
  }

  submit() {
    cy.get(this.selectors.submitButton).click();
    this.waitForPageReady();
  }

  register({ firstName, lastName, email, password, subscribe = false }) {
    this.fillPersonalInformation(firstName, lastName);

    if (subscribe) {
      this.subscribeToNewsletter();
    }

    this.fillSignInInformation(email, password);
    this.submit();
  }

  assertCreateAccountFormIsVisible() {
    cy.get(this.selectors.form).should('be.visible');
  }

  assertAccountCreated() {
    this.getGlobalMessage().should('contain.text', 'Thank you for registering');
  }
}

export default new RegisterPage();
