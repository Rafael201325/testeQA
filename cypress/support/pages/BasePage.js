class BasePage {
  constructor() {
    this.selectors = {
      pageTitle: '.page-title span',
      globalMessage: '[data-ui-id="message-success"], [data-ui-id="message-error"], .message-success, .message-error',
      loader: '.loading-mask, .loader',
      headerCreateAccountLink: '.header.links a[href*="/customer/account/create/"]',
      headerSignInLink: '.authorization-link a',
      minicart: '[data-block="minicart"]',
      minicartButton: '.action.showcart',
      minicartCounter: '.counter-number',
      minicartCheckoutButton: '#top-cart-btn-checkout',
      minicartViewCartLink: 'a.viewcart',
      searchInput: '#search',
      searchButton: '#search_mini_form button[type="submit"]',
    };
  }

  visit(path = '/') {
    cy.visit(path, {
      retryOnNetworkFailure: true,
    });
    this.waitForPageReady();
  }

  waitForPageReady() {
    cy.document().its('readyState').should('eq', 'complete');
  }

  waitForPath(path) {
    cy.location('pathname', { timeout: 30000 }).should('include', path);
    this.waitForPageReady();
  }

  getPageTitle() {
    return cy.get(this.selectors.pageTitle);
  }

  getByText(text) {
    return cy.contains(text);
  }

  getGlobalMessage() {
    return cy.get(this.selectors.globalMessage);
  }

  waitForLoaderToFinish() {
    cy.get('body', { timeout: 15000 }).should(($body) => {
      const visibleLoaders = $body
        .find(this.selectors.loader)
        .filter(':visible')
        .filter((index, loader) => Cypress.$(loader).css('visibility') !== 'hidden');

      expect(visibleLoaders, 'loaders visiveis').to.have.length(0);
    });
  }

  goToCreateAccountFromHeader() {
    cy.get(this.selectors.headerCreateAccountLink).first().click();
    this.waitForPageReady();
  }

  goToSignInFromHeader() {
    cy.get(this.selectors.headerSignInLink).first().click();
    this.waitForPageReady();
  }

  searchProduct(term) {
    cy.get(this.selectors.searchInput).clear().type(term);
    cy.get(this.selectors.searchButton).click();
  }

  openMiniCart() {
    cy.get(this.selectors.minicartButton).click();
    cy.get(this.selectors.minicart).should('have.class', 'active');
  }

  goToCartFromMiniCart() {
    this.openMiniCart();
    cy.get(this.selectors.minicartViewCartLink).click();
    this.waitForPath('/checkout/cart');
  }

  goToCheckoutFromMiniCart() {
    this.openMiniCart();
    cy.get(this.selectors.minicartCheckoutButton).click();
    this.waitForPath('/checkout');
  }
}

export default BasePage;
