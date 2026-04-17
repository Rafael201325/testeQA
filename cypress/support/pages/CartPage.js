import BasePage from './BasePage';

class CartPage extends BasePage {
  constructor() {
    super();

    this.selectors = {
      ...this.selectors,
      cartForm: '#form-validate',
      cartItem: '.cart.item',
      cartItemName: '.product-item-name',
      cartQuantityInput: '.cart.item input.input-text.qty',
      updateCartButton: 'button.action.update',
      removeItemButton: '.action-delete',
      proceedToCheckoutButton: 'button[data-role="proceed-to-checkout"]',
      cartSummary: '.cart-summary',
      grandTotal: '.grand.totals .price',
      emptyCartMessage: '.cart-empty',
    };
  }

  visitCart() {
    this.visit('/checkout/cart/');
    cy.get('body').then(($body) => {
      if ($body.find(this.selectors.cartItem).length) {
        cy.get(this.selectors.cartItem).should('be.visible');
      }
    });
  }

  updateFirstItemQuantity(quantity) {
    cy.get(this.selectors.cartQuantityInput).first().clear().type(String(quantity));
    cy.get(this.selectors.updateCartButton).click();
    this.waitForLoaderToFinish();
  }

  removeFirstItem() {
    cy.get(this.selectors.removeItemButton).first().click();
    this.waitForPageReady();
  }

  proceedToCheckout() {
    cy.get(this.selectors.proceedToCheckoutButton).should('be.enabled').click();
    this.waitForPath('/checkout');
  }

  assertProductIsInCart(productName) {
    cy.get(this.selectors.cartItem).should('be.visible');
    cy.get(this.selectors.cartItemName).should('contain.text', productName);
  }

  assertCartSummaryIsVisible() {
    cy.get(this.selectors.cartSummary).should('be.visible');
    cy.get(this.selectors.grandTotal).should('be.visible');
  }

  assertCartIsEmpty() {
    cy.get(this.selectors.emptyCartMessage).should('be.visible');
  }
}

export default new CartPage();
