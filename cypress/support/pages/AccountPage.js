import BasePage from './BasePage';

class AccountPage extends BasePage {
  visitLogout() {
    this.visit('/customer/account/logout/');
  }

  assertCustomerIsLoggedOut() {
    cy.location('pathname').should('include', '/customer/account/logoutSuccess');
    cy.get(this.selectors.headerSignInLink).should('be.visible');
  }
}

export default new AccountPage();
